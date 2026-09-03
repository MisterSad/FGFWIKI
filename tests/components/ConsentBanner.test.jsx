// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import ConsentBanner from '../../src/components/common/ConsentBanner.jsx';

// The banner only needs `t` to resolve to its English fallback; the real i18n
// instance would pull the 23 locale files over HTTP for nothing here.
vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key, options) => options?.defaultValue ?? key,
    }),
}));

function renderBanner(props = {}) {
    return render(
        <MemoryRouter>
            <ConsentBanner
                onAccept={() => {}}
                onRefuse={() => {}}
                onClose={() => {}}
                {...props}
            />
        </MemoryRouter>
    );
}

afterEach(cleanup);

describe('ConsentBanner', () => {
    it('presents refusing as prominently as accepting', () => {
        renderBanner();

        const accept = screen.getByRole('button', { name: /accept/i });
        const refuse = screen.getByRole('button', { name: /refuse/i });

        // Same flex sizing means neither choice is visually demoted, which is
        // what the CNIL and the EDPB require of a consent interface.
        expect(accept.style.flex).toBe(refuse.style.flex);
        expect(accept.style.padding).toBe(refuse.style.padding);
        expect(accept.style.fontSize).toBe(refuse.style.fontSize);
    });

    it('reports an acceptance', () => {
        const onAccept = vi.fn();
        renderBanner({ onAccept });

        fireEvent.click(screen.getByRole('button', { name: /accept/i }));

        expect(onAccept).toHaveBeenCalledTimes(1);
    });

    it('reports a refusal', () => {
        const onRefuse = vi.fn();
        renderBanner({ onRefuse });

        fireEvent.click(screen.getByRole('button', { name: /refuse/i }));

        expect(onRefuse).toHaveBeenCalledTimes(1);
    });

    it('offers no way out other than deciding, on a first visit', () => {
        const onClose = vi.fn();
        renderBanner({ canDismiss: false, onClose });

        expect(screen.queryByRole('button', { name: /close/i })).toBeNull();

        // Escape must not count as an answer either: silence is not consent.
        fireEvent.keyDown(window, { key: 'Escape' });
        expect(onClose).not.toHaveBeenCalled();
    });

    it('can be dismissed once a decision already exists', () => {
        const onClose = vi.fn();
        renderBanner({ canDismiss: true, onClose });

        fireEvent.click(screen.getByRole('button', { name: /close/i }));
        expect(onClose).toHaveBeenCalledTimes(1);

        fireEvent.keyDown(window, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(2);
    });

    it('links to the privacy policy', () => {
        renderBanner();

        expect(screen.getByRole('link', { name: /privacy policy/i }))
            .toHaveAttribute('href', '/privacy');
    });

    it('is announced as a labelled dialog', () => {
        renderBanner();

        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-labelledby', 'consent-banner-title');
        expect(document.getElementById('consent-banner-title')).toBeInTheDocument();
    });
});
