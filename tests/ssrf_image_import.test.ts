import { describe, it, expect, vi } from 'vitest';
import {
  isSafeImageUrl,
  isPrivateIPv4,
  isPrivateIPv6,
  validateImageHeaders,
  DEFAULT_MAX_SIZE_BYTES
} from '../src/lib/media';

describe('Protection Anti-SSRF pour l\'importation d\'images par URL', () => {
  describe('1. Rejet systématique des vecteurs SSRF critiques (Cahier des charges)', () => {
    it('doit rejeter les adresses de loopback (127.0.0.1)', async () => {
      const safe = await isSafeImageUrl('http://127.0.0.1/secret.png');
      expect(safe).toBe(false);
    });

    it('doit rejeter localhost avec ou sans port', async () => {
      const safe = await isSafeImageUrl('http://localhost:8080/image.jpg');
      expect(safe).toBe(false);
    });

    it('doit rejeter l\'endpoint de métadonnées Cloud (169.254.169.254)', async () => {
      const safe = await isSafeImageUrl('http://169.254.169.254/latest/meta-data/');
      expect(safe).toBe(false);
    });

    it('doit rejeter les adresses du réseau privé RFC 1918 classe A (10.0.0.1)', async () => {
      const safe = await isSafeImageUrl('http://10.0.0.1/pic.png');
      expect(safe).toBe(false);
    });

    it('doit rejeter les protocoles locaux arbitraires (file:///)', async () => {
      const safe = await isSafeImageUrl('file:///etc/passwd');
      expect(safe).toBe(false);
    });
  });

  describe('2. Rejet des autres plages IP privées, réservées et protocoles non autorisés', () => {
    it('doit rejeter les adresses RFC 1918 classe B (172.16.0.0/12)', async () => {
      expect(await isSafeImageUrl('http://172.16.0.1/image.png')).toBe(false);
      expect(await isSafeImageUrl('http://172.31.255.255/banner.jpg')).toBe(false);
    });

    it('doit rejeter les adresses RFC 1918 classe C (192.168.0.0/16)', async () => {
      expect(await isSafeImageUrl('http://192.168.1.254/camera.jpg')).toBe(false);
      expect(await isSafeImageUrl('https://192.168.0.1/logo.webp')).toBe(false);
    });

    it('doit rejeter l\'adresse 0.0.0.0', async () => {
      expect(await isSafeImageUrl('http://0.0.0.0/avatar.jpg')).toBe(false);
    });

    it('doit rejeter les adresses IPv6 loopback et privées', async () => {
      expect(await isSafeImageUrl('http://[::1]/avatar.png')).toBe(false);
      expect(await isSafeImageUrl('http://[fe80::1]/avatar.png')).toBe(false);
      expect(await isSafeImageUrl('http://[fc00::1]/avatar.png')).toBe(false);
      expect(await isSafeImageUrl('http://[fd12:3456:789a::1]/avatar.png')).toBe(false);
    });

    it('doit rejeter les protocoles ftp, gopher, data, javascript', async () => {
      expect(await isSafeImageUrl('ftp://example.com/image.png')).toBe(false);
      expect(await isSafeImageUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(false);
      expect(await isSafeImageUrl('javascript:alert(1)')).toBe(false);
    });

    it('doit rejeter les URLs contenant des identifiants utilisateur (user:pass@host)', async () => {
      const safe = await isSafeImageUrl('http://admin:secret@images.unsplash.com/photo-1234');
      expect(safe).toBe(false);
    });
  });

  describe('3. Validation des adresses IP unitaires (isPrivateIPv4 / isPrivateIPv6)', () => {
    it('détecte correctement toutes les plages privées IPv4', () => {
      expect(isPrivateIPv4('10.255.0.1')).toBe(true);
      expect(isPrivateIPv4('172.20.10.5')).toBe(true);
      expect(isPrivateIPv4('192.168.10.1')).toBe(true);
      expect(isPrivateIPv4('127.0.0.1')).toBe(true);
      expect(isPrivateIPv4('169.254.169.254')).toBe(true);
      expect(isPrivateIPv4('100.64.0.1')).toBe(true); // CGNAT
      expect(isPrivateIPv4('224.0.0.1')).toBe(true); // Multicast
      expect(isPrivateIPv4('8.8.8.8')).toBe(false); // Google Public DNS
      expect(isPrivateIPv4('1.1.1.1')).toBe(false); // Cloudflare Public DNS
    });

    it('détecte correctement les plages IPv6', () => {
      expect(isPrivateIPv6('::1')).toBe(true);
      expect(isPrivateIPv6('fe80::1ff:fe23:4567')).toBe(true);
      expect(isPrivateIPv6('fc00::1')).toBe(true);
      expect(isPrivateIPv6('fd00::1')).toBe(true);
      expect(isPrivateIPv6('::ffff:127.0.0.1')).toBe(true); // IPv4-mapped IPv6
      expect(isPrivateIPv6('2606:4700:4700::1111')).toBe(false); // Cloudflare Public IPv6
    });
  });

  describe('4. Détection des domaines rebinding et résolution DNS', () => {
    it('rejette un nom de domaine pointant vers une IP de loopback via DNS', async () => {
      const mockResolver = async () => ['127.0.0.1'];
      const safe = await isSafeImageUrl('http://malicious-local-redirect.com/avatar.png', {
        dnsResolver: mockResolver
      });
      expect(safe).toBe(false);
    });

    it('rejette un nom de domaine pointant vers les métadonnées Cloud AWS', async () => {
      const mockResolver = async () => ['169.254.169.254'];
      const safe = await isSafeImageUrl('http://metadata-spoof.org/creds.json', {
        dnsResolver: mockResolver
      });
      expect(safe).toBe(false);
    });

    it('autorise une URL publique légitime (ex: images.unsplash.com)', async () => {
      const safe = await isSafeImageUrl('https://images.unsplash.com/photo-1579783902614-a3fb3927b675');
      expect(safe).toBe(true);
    });
  });

  describe('5. Vérification des en-têtes de réponse (Content-Type & Content-Length)', () => {
    it('accepte les formats images valides (JPEG, PNG, WebP, AVIF) dans la limite autorisée', () => {
      const response = new Response(null, {
        status: 200,
        headers: {
          'content-type': 'image/webp',
          'content-length': '524288' // 512 kB
        }
      });

      const result = validateImageHeaders(response);
      expect(result.valid).toBe(true);
      expect(result.contentType).toBe('image/webp');
      expect(result.contentLength).toBe(524288);
    });

    it('rejette les types de contenu non autorisés (ex: text/html, application/json)', () => {
      const response = new Response(null, {
        status: 200,
        headers: {
          'content-type': 'text/html; charset=UTF-8',
          'content-length': '1024'
        }
      });

      const result = validateImageHeaders(response);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('Disallowed content type: text/html');
    });

    it('rejette expressément le format SVG pour prévenir l\'injection XSS', () => {
      const response = new Response(null, {
        status: 200,
        headers: {
          'content-type': 'image/svg+xml',
          'content-length': '2048'
        }
      });

      const result = validateImageHeaders(response);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('SVG format is forbidden');
    });

    it('rejette les images dépassant la taille maximale autorisée', () => {
      const oversize = DEFAULT_MAX_SIZE_BYTES + 1024;
      const response = new Response(null, {
        status: 200,
        headers: {
          'content-type': 'image/jpeg',
          'content-length': oversize.toString()
        }
      });

      const result = validateImageHeaders(response, DEFAULT_MAX_SIZE_BYTES);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('exceeds limit');
    });

    it('rejette les réponses en erreur HTTP (ex: 404, 500)', () => {
      const response = new Response(null, {
        status: 404,
        statusText: 'Not Found'
      });

      const result = validateImageHeaders(response);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('HTTP error status 404');
    });
  });
});
