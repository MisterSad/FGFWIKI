// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import type { Article, ArticleRevision, ArticleCategory } from '../src/types/article';
import { ArticleHeader } from '../src/components/article/ArticleHeader';
import { TableOfContents, extractHeadings, slugifyHeading } from '../src/components/article/TableOfContents';
import { ArticleContent } from '../src/components/article/ArticleContent';
import { ArticleRevisionsModal } from '../src/components/article/ArticleRevisionsModal';
import { ArticleViewer } from '../src/components/ArticleViewer';

afterEach(cleanup);

describe('Modular Article Viewer Suite', () => {
  const mockRevision1: ArticleRevision = {
    id: 'rev-001',
    articleSlug: 'void-navigation-tactics',
    revisionNumber: 1,
    author: 'Commander_Vance',
    createdAt: '2026-02-15T09:00:00.000Z',
    summary: 'Initial draft of void navigation manual.',
    changeType: 'create',
  };

  const mockRevision2: ArticleRevision = {
    id: 'rev-002',
    articleSlug: 'void-navigation-tactics',
    revisionNumber: 2,
    author: 'Captain_Harlock',
    createdAt: '2026-02-20T16:30:00.000Z',
    summary: 'Updated gravity well escape vectors and shield cycling.',
    diff: { addedLines: 18, removedLines: 4 },
    changeType: 'update',
  };

  const mockArticle: Article = {
    slug: 'void-navigation-tactics',
    title: 'Void Navigation Tactics',
    description: 'Comprehensive strategies for deep-void hyperspace routing and combat evasion.',
    category: 'guides' as ArticleCategory,
    tags: ['navigation', 'hyperspace', 'tactics'],
    author: 'Commander_Vance',
    createdAt: '2026-02-15T09:00:00.000Z',
    updatedAt: '2026-02-20T16:30:00.000Z',
    draft: false,
    content: `
## Hyperspace Corridors

Safe lanes across the frontier are mapped by automated beacon satellites.

### Beacon Calibration

Frequencies must align with the local stellar magnetic resonance.

## Gravity Well Maneuvers

Approaching heavy bodies at sub-light requires synchronized reverse thrusters.
    `.trim(),
    revisions: [mockRevision1, mockRevision2],
  };

  describe('1. ArticleHeader (Rendu isolé et métadonnées)', () => {
    it('affiche correctement le titre, la description, la catégorie et l auteur', () => {
      render(React.createElement(ArticleHeader, { frontmatter: mockArticle }));

      expect(screen.getByTestId('article-title')).toHaveTextContent('Void Navigation Tactics');
      expect(screen.getByTestId('article-description')).toHaveTextContent(
        'Comprehensive strategies for deep-void hyperspace routing'
      );
      expect(screen.getByTestId('category-badge')).toHaveTextContent('guides');
      expect(screen.getByTestId('article-author')).toHaveTextContent('Commander_Vance');
    });

    it('affiche le badge statut Published pour les articles publiés', () => {
      render(React.createElement(ArticleHeader, { frontmatter: { ...mockArticle, draft: false } }));
      expect(screen.getByTestId('status-badge')).toHaveTextContent(/Published/i);
    });

    it('affiche le badge statut Draft pour les brouillons', () => {
      render(React.createElement(ArticleHeader, { frontmatter: { ...mockArticle, draft: true } }));
      expect(screen.getByTestId('status-badge')).toHaveTextContent(/Draft/i);
    });

    it('affiche tous les tags avec préfixe #', () => {
      render(React.createElement(ArticleHeader, { frontmatter: mockArticle }));
      expect(screen.getByTestId('tag-navigation')).toHaveTextContent('#navigation');
      expect(screen.getByTestId('tag-hyperspace')).toHaveTextContent('#hyperspace');
      expect(screen.getByTestId('tag-tactics')).toHaveTextContent('#tactics');
    });

    it('déclenche onBack et onShowRevisions lors des clics', () => {
      const handleBack = vi.fn();
      const handleRevisions = vi.fn();

      render(
        React.createElement(ArticleHeader, {
          frontmatter: mockArticle,
          onBack: handleBack,
          onShowRevisions: handleRevisions,
          revisionCount: 2,
        })
      );

      const backBtn = screen.getByRole('button', { name: /retour/i });
      fireEvent.click(backBtn);
      expect(handleBack).toHaveBeenCalledTimes(1);

      const revisionsBtn = screen.getByTestId('revisions-button');
      fireEvent.click(revisionsBtn);
      expect(handleRevisions).toHaveBeenCalledTimes(1);
    });
  });

  describe('2. TableOfContents (Extraction & Navigation)', () => {
    it('extrait correctement les headings h2 et h3 depuis le Markdown', () => {
      const headings = extractHeadings(mockArticle.content);

      expect(headings).toHaveLength(3);
      expect(headings[0]).toEqual({
        id: 'hyperspace-corridors',
        text: 'Hyperspace Corridors',
        level: 2,
      });
      expect(headings[1]).toEqual({
        id: 'beacon-calibration',
        text: 'Beacon Calibration',
        level: 3,
      });
      expect(headings[2]).toEqual({
        id: 'gravity-well-maneuvers',
        text: 'Gravity Well Maneuvers',
        level: 2,
      });
    });

    it('génère des slugs conformes via slugifyHeading', () => {
      expect(slugifyHeading('Évasion & Vitesse-Lumière 100%')).toBe('évasion-vitesse-lumière-100');
      expect(slugifyHeading('Heavy Armor vs Kinetic Shields')).toBe('heavy-armor-vs-kinetic-shields');
    });

    it('rend les liens de navigation ancrés et déclenche onHeadingClick', () => {
      const handleHeadingClick = vi.fn();
      render(
        React.createElement(TableOfContents, {
          content: mockArticle.content,
          onHeadingClick: handleHeadingClick,
        })
      );

      const firstLink = screen.getByTestId('toc-link-hyperspace-corridors');
      expect(firstLink).toHaveAttribute('href', '#hyperspace-corridors');
      expect(firstLink).toHaveTextContent('Hyperspace Corridors');

      fireEvent.click(firstLink);
      expect(handleHeadingClick).toHaveBeenCalledWith('hyperspace-corridors');
    });

    it('retourne null si aucun heading n est présent', () => {
      const { container } = render(
        React.createElement(TableOfContents, { content: 'Simple paragraph without headings.' })
      );
      expect(container.firstChild).toBeNull();
    });
  });

  describe('3. ArticleContent (Rendu sécurisé et assainissement)', () => {
    it('rend le HTML assaini avec des IDs d ancres sur les titres', () => {
      render(React.createElement(ArticleContent, { content: mockArticle.content }));

      const contentEl = screen.getByTestId('article-sanitized-body');
      expect(contentEl.innerHTML).toContain('id="hyperspace-corridors"');
      expect(contentEl.innerHTML).toContain('id="beacon-calibration"');
      expect(contentEl.innerHTML).toContain('id="gravity-well-maneuvers"');
    });

    it('neutralise les vecteurs XSS et les scripts malveillants', () => {
      const maliciousMarkdown = `
## Titre Sûr

<script>alert("XSS_ATTACK")</script>
<img src="x" onerror="alert(1)" />
<iframe src="javascript:alert(2)"></iframe>
[Lien Frauduleux](javascript:alert(3))
Texte sain après injection.
      `.trim();

      render(React.createElement(ArticleContent, { content: maliciousMarkdown }));

      const contentEl = screen.getByTestId('article-sanitized-body');
      expect(contentEl.innerHTML).not.toContain('<script');
      expect(contentEl.innerHTML).not.toContain('XSS_ATTACK');
      expect(contentEl.innerHTML).not.toContain('onerror');
      expect(contentEl.innerHTML).not.toContain('<iframe');
      expect(contentEl.innerHTML).not.toContain('javascript:');
      expect(contentEl.innerHTML).toContain('Texte sain après injection');
    });
  });

  describe('4. ArticleRevisionsModal (Historique Zod)', () => {
    it('ne s affiche pas lorsque isOpen=false', () => {
      render(
        React.createElement(ArticleRevisionsModal, {
          isOpen: false,
          onClose: () => {},
          revisions: mockArticle.revisions,
        })
      );

      expect(screen.queryByTestId('revisions-modal')).not.toBeInTheDocument();
    });

    it('affiche la liste des révisions avec les métadonnées et le badge Current', () => {
      render(
        React.createElement(ArticleRevisionsModal, {
          isOpen: true,
          onClose: () => {},
          revisions: mockArticle.revisions,
          currentRevisionNumber: 2,
        })
      );

      expect(screen.getByTestId('revisions-modal')).toBeInTheDocument();
      expect(screen.getByTestId('revision-item-2')).toHaveTextContent(/Current/i);
      expect(screen.getByTestId('revision-item-2')).toHaveTextContent('+18 lines');
      expect(screen.getByTestId('revision-item-1')).toHaveTextContent('Commander_Vance');
    });

    it('permet de fermer la modale via le bouton fermer ou la touche Escape', () => {
      const handleClose = vi.fn();
      render(
        React.createElement(ArticleRevisionsModal, {
          isOpen: true,
          onClose: handleClose,
          revisions: mockArticle.revisions,
        })
      );

      const closeBtn = screen.getByTestId('close-revisions-modal');
      fireEvent.click(closeBtn);
      expect(handleClose).toHaveBeenCalledTimes(1);

      fireEvent.keyDown(window, { key: 'Escape' });
      expect(handleClose).toHaveBeenCalledTimes(2);
    });

    it('permet de sélectionner une révision précédente', () => {
      const handleSelect = vi.fn();
      render(
        React.createElement(ArticleRevisionsModal, {
          isOpen: true,
          onClose: () => {},
          revisions: mockArticle.revisions,
          onSelectRevision: handleSelect,
        })
      );

      const rev1Item = screen.getByTestId('revision-item-1');
      fireEvent.click(rev1Item);
      expect(handleSelect).toHaveBeenCalledWith(mockRevision1);
    });
  });

  describe('5. ArticleViewer (Conteneur orchestrateur complet)', () => {
    it('orchestre le header, la table des matières et le contenu principal', () => {
      render(React.createElement(ArticleViewer, { article: mockArticle }));

      expect(screen.getByTestId('article-title')).toHaveTextContent('Void Navigation Tactics');
      expect(screen.getByTestId('toc-link-hyperspace-corridors')).toBeInTheDocument();
      expect(screen.getByTestId('article-sanitized-body')).toHaveTextContent('Safe lanes across the frontier');
    });

    it('ouvre la modale des révisions lorsque le bouton est cliqué', () => {
      render(React.createElement(ArticleViewer, { article: mockArticle }));

      expect(screen.queryByTestId('revisions-modal')).not.toBeInTheDocument();

      const revisionsBtn = screen.getByTestId('revisions-button');
      fireEvent.click(revisionsBtn);

      expect(screen.getByTestId('revisions-modal')).toBeInTheDocument();
    });
  });
});
