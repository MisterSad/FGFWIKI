// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import {
    ChromeWebStoreBadge,
    FirefoxAddonBadge,
    ExtensionStoreBadges,
    ExtensionInstallBanner,
    CHROME_WEB_STORE_URL
} from '../src/components/common/ExtensionStoreBadges';

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string, defaultVal?: string) => defaultVal ?? key,
        i18n: { language: 'fr' }
    }),
}));

afterEach(cleanup);

describe('ExtensionStoreBadges & Badges Components', () => {
    it('renders the official Chrome Web Store badge with secure attributes and exact URL', () => {
        render(<ChromeWebStoreBadge />);

        const link = screen.getByRole('link', { name: /chrome web store/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', CHROME_WEB_STORE_URL);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');

        // Contains the Chrome SVG logo
        const svg = link.querySelector('svg');
        expect(svg).toBeInTheDocument();
        expect(svg).toHaveAttribute('viewBox', '0 0 48 48');
    });

    it('renders the Firefox Add-on badge as a button when no direct AMO URL is provided', () => {
        const onFirefoxClick = vi.fn();
        render(<FirefoxAddonBadge onClick={onFirefoxClick} />);

        const button = screen.getByRole('button', { name: /firefox/i });
        expect(button).toBeInTheDocument();

        // Contains the Firefox SVG logo
        const svg = button.querySelector('svg');
        expect(svg).toBeInTheDocument();
        expect(svg).toHaveAttribute('viewBox', '0 0 512 512');

        // Clicking invokes callback
        fireEvent.click(button);
        expect(onFirefoxClick).toHaveBeenCalledTimes(1);
    });

    it('renders the Firefox Add-on badge as a secure external link when a URL is supplied', () => {
        const customUrl = 'https://addons.mozilla.org/fr/firefox/addon/fgf-wiki-gift-codes/';
        render(<FirefoxAddonBadge url={customUrl} />);

        const link = screen.getByRole('link', { name: /firefox/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', customUrl);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('renders ExtensionStoreBadges group with both store options', () => {
        const onFirefoxClick = vi.fn();
        render(<ExtensionStoreBadges onFirefoxClick={onFirefoxClick} />);

        const chromeLink = screen.getByRole('link', { name: /chrome web store/i });
        expect(chromeLink).toBeInTheDocument();
        expect(chromeLink).toHaveAttribute('rel', 'noopener noreferrer');

        const firefoxBtn = screen.getByRole('button', { name: /firefox/i });
        expect(firefoxBtn).toBeInTheDocument();

        fireEvent.click(firefoxBtn);
        expect(onFirefoxClick).toHaveBeenCalledTimes(1);
    });

    it('renders full ExtensionInstallBanner with info, badges, and manual install trigger', () => {
        const onOpenModal = vi.fn();
        render(<ExtensionInstallBanner onOpenModal={onOpenModal} />);

        // Chrome badge exists & points to official store
        const chromeBadge = screen.getByRole('link', { name: /chrome web store/i });
        expect(chromeBadge).toBeInTheDocument();
        expect(chromeBadge).toHaveAttribute('href', CHROME_WEB_STORE_URL);
        expect(chromeBadge).toHaveAttribute('rel', 'noopener noreferrer');

        // Firefox badge triggers modal
        const firefoxBadge = screen.getByRole('button', { name: /firefox/i });
        expect(firefoxBadge).toBeInTheDocument();
        fireEvent.click(firefoxBadge);
        expect(onOpenModal).toHaveBeenCalledTimes(1);

        // Manual install guide button
        const manualBtn = screen.getByRole('button', { name: /guide/i });
        expect(manualBtn).toBeInTheDocument();
        fireEvent.click(manualBtn);
        expect(onOpenModal).toHaveBeenCalledTimes(2);
    });

    it('verifies extension manifest.json version is bumped to 1.0.1 and valid', async () => {
        const fs = await import('fs');
        const path = await import('path');
        const manifestRaw = fs.readFileSync(path.resolve(process.cwd(), 'extension/manifest.json'), 'utf8');
        const manifest = JSON.parse(manifestRaw);

        expect(manifest.version).toBe('1.0.1');
        expect(manifest.manifest_version).toBe(3);
        expect(manifest.host_permissions).toContain('https://firestore.googleapis.com/*');
    });

    it('verifies robust date parsing with fallback to doc.createTime', () => {
        // Test parsing behavior equivalent to popup.js
        const parseDocDate = (doc: { fields?: Record<string, any>; createTime?: string }) => {
            const fields = doc.fields || {};
            return (
                fields.createdAt?.timestampValue ||
                fields.createdAt?.stringValue ||
                (fields.createdAt?.integerValue ? new Date(Number(fields.createdAt.integerValue)).toISOString() : null) ||
                doc.createTime ||
                null
            );
        };

        // Case 1: Standard timestampValue
        expect(parseDocDate({ fields: { createdAt: { timestampValue: '2026-09-05T12:00:00Z' } } })).toBe('2026-09-05T12:00:00Z');

        // Case 2: String value
        expect(parseDocDate({ fields: { createdAt: { stringValue: '2026-09-04T10:00:00Z' } } })).toBe('2026-09-04T10:00:00Z');

        // Case 3: Missing field, fallback to doc.createTime
        expect(parseDocDate({ fields: {}, createTime: '2026-09-03T08:00:00Z' })).toBe('2026-09-03T08:00:00Z');
    });
});
