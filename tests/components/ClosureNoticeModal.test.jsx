// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import ClosureNoticeModal from '../../src/components/modals/ClosureNoticeModal.jsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCALES_DIR = path.resolve(__dirname, '../../public/locales');

vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key, options) => options?.defaultValue ?? key,
    }),
}));

afterEach(() => {
    cleanup();
    document.body.style.overflow = '';
});

describe('ClosureNoticeModal', () => {
    it('renders nothing when closed', () => {
        const { container } = render(<ClosureNoticeModal isOpen={false} onClose={() => {}} />);
        expect(container.firstChild).toBeNull();
    });

    it('renders an accessible dialog announcing the January 31, 2027 closure', () => {
        render(<ClosureNoticeModal isOpen={true} onClose={() => {}} />);

        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(dialog).toHaveAttribute('aria-labelledby', 'closure-modal-title');
        expect(document.getElementById('closure-modal-title')).toHaveTextContent(/January 31, 2027/i);
        expect(screen.getAllByText(/January 31, 2027/i).length).toBeGreaterThanOrEqual(2);
    });

    it('calls onClose when clicking the primary acknowledge button', () => {
        const onClose = vi.fn();
        render(<ClosureNoticeModal isOpen={true} onClose={onClose} />);

        fireEvent.click(screen.getByRole('button', { name: /Continue to FGF WIKI/i }));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when clicking the close button', () => {
        const onClose = vi.fn();
        render(<ClosureNoticeModal isOpen={true} onClose={onClose} />);

        fireEvent.click(screen.getByRole('button', { name: /Close/i }));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when pressing Escape', () => {
        const onClose = vi.fn();
        render(<ClosureNoticeModal isOpen={true} onClose={onClose} />);

        fireEvent.keyDown(window, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose on backdrop click but not when clicking inside the card', () => {
        const onClose = vi.fn();
        render(<ClosureNoticeModal isOpen={true} onClose={onClose} />);

        fireEvent.click(document.getElementById('closure-modal-title'));
        expect(onClose).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole('dialog'));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('locks body scroll while open and restores the previous overflow value', () => {
        document.body.style.overflow = 'auto';
        const { unmount } = render(<ClosureNoticeModal isOpen={true} onClose={() => {}} />);

        expect(document.body.style.overflow).toBe('hidden');

        unmount();
        expect(document.body.style.overflow).toBe('auto');
    });

    it('has complete closure_modal translations in all 23 locales', () => {
        const requiredKeys = [
            'badge',
            'title',
            'date_label',
            'date_value',
            'body_1',
            'body_2',
            'thanks',
            'acknowledge_btn',
        ];

        const langs = fs
            .readdirSync(LOCALES_DIR)
            .filter((entry) => fs.statSync(path.join(LOCALES_DIR, entry)).isDirectory())
            .sort();

        expect(langs.length).toBe(23);

        const enData = JSON.parse(
            fs.readFileSync(path.join(LOCALES_DIR, 'en', 'translation.json'), 'utf8')
        );
        const enTitle = enData.closure_modal?.title;

        for (const lang of langs) {
            const data = JSON.parse(
                fs.readFileSync(path.join(LOCALES_DIR, lang, 'translation.json'), 'utf8')
            );
            expect(data.closure_modal, `${lang} missing closure_modal`).toBeDefined();

            for (const key of requiredKeys) {
                const value = data.closure_modal[key];
                expect(typeof value, `${lang}.${key} must be string`).toBe('string');
                expect(value.trim().length, `${lang}.${key} must be non-empty`).toBeGreaterThan(0);
            }

            expect(data.closure_modal.title, `${lang}.title must mention 2027`).toContain('2027');
            expect(data.closure_modal.date_value, `${lang}.date_value must mention 2027`).toContain('2027');

            if (lang !== 'en') {
                expect(data.closure_modal.title, `${lang}.title must be translated`).not.toBe(enTitle);
            }
        }
    });
});
