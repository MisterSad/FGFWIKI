// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { SlidingWindowRateLimiter } from '../src/lib/rateLimit';
import {
  normalizeSearchQuery,
  handleSearchRequest,
  createDebouncedSearch
} from '../src/lib/search';

describe('Recherche Wiki : Debounce, Normalisation et Rate-Limiting', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('1. Normalisation des requêtes de recherche', () => {
    it('effectue un trim des espaces superflus', () => {
      const result = normalizeSearchQuery('   Vaisseau Amiral   ');
      expect(result.valid).toBe(true);
      expect(result.query).toBe('Vaisseau Amiral');
    });

    it('rejette les requêtes vides ou ne contenant que des espaces', () => {
      expect(normalizeSearchQuery('').valid).toBe(false);
      expect(normalizeSearchQuery('    ').valid).toBe(false);
      expect(normalizeSearchQuery('   ').error).toContain('cannot be empty');
    });

    it('rejette les chaînes dépassant la taille maximale autorisée (100 caractères)', () => {
      const longQuery = 'a'.repeat(101);
      const result = normalizeSearchQuery(longQuery, 100);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('exceeds maximum length of 100');
    });

    it('accepte les chaînes de 100 caractères exactement', () => {
      const exactQuery = 'b'.repeat(100);
      const result = normalizeSearchQuery(exactQuery, 100);
      expect(result.valid).toBe(true);
      expect(result.query.length).toBe(100);
    });
  });

  describe('2. Rate-Limiting Sliding Window & Code HTTP 429', () => {
    it('autorise jusqu\'à 30 requêtes par minute pour un même client', () => {
      const limiter = new SlidingWindowRateLimiter({
        windowMs: 60_000,
        maxRequests: 30
      });

      const clientId = 'client-player-1';

      for (let i = 1; i <= 30; i++) {
        const res = limiter.consume(clientId, 1000);
        expect(res.status).toBe(200);
        expect(res.headers['X-RateLimit-Limit']).toBe('30');
        expect(res.headers['X-RateLimit-Remaining']).toBe(String(30 - i));
      }
    });

    it('lève le statut HTTP 429 et le header Retry-After dès la 31ème requête', () => {
      const limiter = new SlidingWindowRateLimiter({
        windowMs: 60_000,
        maxRequests: 30
      });

      const clientId = 'client-player-spammer';
      const now = 10_000;

      // Consommer les 30 requêtes
      for (let i = 0; i < 30; i++) {
        limiter.consume(clientId, now);
      }

      // 31ème requête
      const blockedRes = limiter.consume(clientId, now);
      expect(blockedRes.status).toBe(429);
      expect(blockedRes.error).toBe('Too Many Requests');
      expect(blockedRes.headers['Retry-After']).toBeDefined();
      expect(Number(blockedRes.headers['Retry-After'])).toBeGreaterThan(0);
      expect(blockedRes.headers['X-RateLimit-Remaining']).toBe('0');
    });

    it('isole les quotas entre clients distincts', () => {
      const limiter = new SlidingWindowRateLimiter({
        windowMs: 60_000,
        maxRequests: 30
      });

      // Saturer client A
      for (let i = 0; i < 30; i++) {
        limiter.consume('client-A', 1000);
      }
      expect(limiter.consume('client-A', 1000).status).toBe(429);

      // Client B doit rester totalement opérationnel
      const clientBRes = limiter.consume('client-B', 1000);
      expect(clientBRes.status).toBe(200);
      expect(clientBRes.headers['X-RateLimit-Remaining']).toBe('29');
    });

    it('réinitialise le quota après expiration de la fenêtre temporelle de 60 secondes', () => {
      const limiter = new SlidingWindowRateLimiter({
        windowMs: 60_000,
        maxRequests: 5
      });

      const clientId = 'client-reseter';
      const startTime = 1_000_000;

      // Épuiser le quota
      for (let i = 0; i < 5; i++) {
        limiter.consume(clientId, startTime);
      }
      expect(limiter.consume(clientId, startTime).status).toBe(429);

      // Avancer le temps de 61 secondes (fenêtre expirée)
      const afterWindow = startTime + 61_000;
      const renewedRes = limiter.consume(clientId, afterWindow);
      expect(renewedRes.status).toBe(200);
      expect(renewedRes.headers['X-RateLimit-Remaining']).toBe('4');
    });
  });

  describe('3. Intégration handler & Rejet par middleware', () => {
    it('renvoie HTTP 400 pour une requête trop longue via handleSearchRequest', async () => {
      const searchFn = vi.fn().mockResolvedValue(['res1']);
      const res = await handleSearchRequest('x'.repeat(120), 'c1', searchFn, { maxLength: 100 });

      expect(res.status).toBe(400);
      expect(res.error).toContain('exceeds maximum length');
      expect(searchFn).not.toHaveBeenCalled();
    });

    it('renvoie HTTP 429 via handleSearchRequest quand le limiteur est saturé', async () => {
      const limiter = new SlidingWindowRateLimiter({ windowMs: 10_000, maxRequests: 1 });
      limiter.consume('rate-limited-user');

      const searchFn = vi.fn().mockResolvedValue(['data']);
      const res = await handleSearchRequest('Hari Seldon', 'rate-limited-user', searchFn, { limiter });

      expect(res.status).toBe(429);
      expect(res.headers?.['Retry-After']).toBeDefined();
      expect(searchFn).not.toHaveBeenCalled();
    });
  });

  describe('4. Debounce côté client et annulation via AbortController', () => {
    it('applique un debounce strict de 300 ms sur les frappes successives', async () => {
      const searchFn = vi.fn().mockImplementation(async (q: string) => [`result-${q}`]);
      const debounced = createDebouncedSearch(searchFn, 300);

      // Frappes rapides de l'utilisateur
      debounced.search('f');
      debounced.search('fo');
      debounced.search('fou');
      const lastPromise = debounced.search('foundation');

      // À 100ms, aucune recherche n'a été déclenchée
      vi.advanceTimersByTime(100);
      expect(searchFn).not.toHaveBeenCalled();

      // À 300ms après la dernière frappe
      vi.advanceTimersByTime(200);
      await vi.runAllTimersAsync();

      const result = await lastPromise;
      expect(searchFn).toHaveBeenCalledTimes(1);
      expect(searchFn).toHaveBeenCalledWith('foundation', expect.any(AbortSignal));
      expect(result.status).toBe(200);
      expect(result.data).toEqual(['result-foundation']);
    });

    it('déclenche le signal d\'annulation (AbortController) sur la requête précédente', async () => {
      let firstSignal: AbortSignal | null = null;
      let secondSignal: AbortSignal | null = null;

      const searchFn = vi.fn().mockImplementation((q: string, signal: AbortSignal) => {
        if (q === 'first') {
          firstSignal = signal;
          return new Promise<string[]>(() => {
            // Pending in-flight promise
          });
        }
        if (q === 'second') {
          secondSignal = signal;
          return Promise.resolve([q]);
        }
        return Promise.resolve([q]);
      });

      const debounced = createDebouncedSearch(searchFn, 100);

      debounced.search('first');
      // Avancer pour exécuter le timer du premier et déclencher l'appel réseau
      vi.advanceTimersByTime(100);

      expect(firstSignal).not.toBeNull();
      expect((firstSignal as unknown as AbortSignal).aborted).toBe(false);

      // Lancer un second appel pendant que le premier est en cours : le premier doit être annulé
      debounced.search('second');
      expect((firstSignal as unknown as AbortSignal).aborted).toBe(true);

      vi.advanceTimersByTime(100);
      await vi.runAllTimersAsync();

      expect(secondSignal).not.toBeNull();
      expect((secondSignal as unknown as AbortSignal).aborted).toBe(false);
    });

    it('permet l\'annulation manuelle explicite via cancel()', () => {
      const searchFn = vi.fn().mockResolvedValue(['test']);
      const debounced = createDebouncedSearch(searchFn, 300);

      debounced.search('abandoned query');
      debounced.cancel();

      vi.advanceTimersByTime(500);
      expect(searchFn).not.toHaveBeenCalled();
    });
  });
});
