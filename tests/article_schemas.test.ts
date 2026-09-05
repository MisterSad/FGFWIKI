import { describe, it, expect } from 'vitest';
import {
  ArticleFrontmatterSchema,
  StrictArticleFrontmatterSchema,
  ArticleRevisionSchema,
  ArticleSchema,
  validateArticleData,
  validateArticleRevision,
  validateFullArticle,
  ARTICLE_CATEGORIES,
  ArticleCategory,
} from '../src/schemas/articleSchema';

describe('Article Schemas & Validation', () => {
  const validFrontmatter = {
    slug: 'stellar-combat-tactics',
    title: 'Stellar Combat Tactics',
    description: 'Mastering fleet positioning, shield cycling, and kinetic weapon loadouts.',
    category: 'guides' as ArticleCategory,
    tags: ['fleet', 'tactics', 'combat'],
    author: 'Commander_Vance',
    createdAt: '2026-03-01T10:00:00.000Z',
    updatedAt: '2026-03-02T14:30:00.000Z',
    draft: false,
  };

  describe('1. Conformité des métadonnées frontmatter', () => {
    it('valide un frontmatter complet et conforme', () => {
      const result = validateArticleData(validFrontmatter);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.slug).toBe('stellar-combat-tactics');
        expect(result.data.title).toBe('Stellar Combat Tactics');
        expect(result.data.category).toBe('guides');
        expect(result.data.draft).toBe(false);
      }
    });

    it('attribue draft=false par défaut lorsque le champ est omis', () => {
      const { draft: _, ...withoutDraft } = validFrontmatter;
      const result = validateArticleData(withoutDraft);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.draft).toBe(false);
      }
    });

    it('accepte les dates ISO 8601 avec offset de fuseau horaire', () => {
      const withOffset = {
        ...validFrontmatter,
        createdAt: '2026-03-01T12:00:00+02:00',
        updatedAt: '2026-03-02T18:45:00+02:00',
      };
      const result = validateArticleData(withOffset);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.createdAt).toBe('2026-03-01T12:00:00+02:00');
      }
    });

    it('accepte un auteur avec caractères accentués ou espaces', () => {
      const withAccentAuthor = {
        ...validFrontmatter,
        author: 'Capitaine André N.-Vance',
      };
      const result = validateArticleData(withAccentAuthor);

      expect(result.success).toBe(true);
    });
  });

  describe('2. Validation stricte du slug (kebab-case)', () => {
    it('accepte des slugs kebab-case valides', () => {
      const validSlugs = [
        'guide',
        'fleet-combat-v2',
        '10-essential-tricks',
        'a-b-c-d',
        'alpha-99-beta',
      ];

      for (const slug of validSlugs) {
        const result = validateArticleData({ ...validFrontmatter, slug });
        expect(result.success, `Slug "${slug}" should be accepted`).toBe(true);
      }
    });

    it('rejette les slugs avec espaces', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        slug: 'stellar combat tactics',
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'slug')).toBe(true);
        expect(result.error.message).toContain('kebab-case');
      }
    });

    it('rejette les slugs contenant des majuscules', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        slug: 'Stellar-Combat',
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'slug')).toBe(true);
      }
    });

    it('rejette les slugs avec tirets consécutifs, initiaux ou finaux', () => {
      const invalidTirets = [
        '-stellar-combat',
        'stellar-combat-',
        'stellar--combat',
      ];

      for (const slug of invalidTirets) {
        const result = validateArticleData({ ...validFrontmatter, slug });
        expect(result.success, `Slug "${slug}" should be rejected`).toBe(false);
      }
    });

    it('rejette les slugs avec caractères spéciaux ou ponctuation', () => {
      const invalidSpecial = [
        'stellar_combat',
        'combat@guide',
        'stellar.combat',
        'guide!',
        'guide#1',
      ];

      for (const slug of invalidSpecial) {
        const result = validateArticleData({ ...validFrontmatter, slug });
        expect(result.success, `Slug "${slug}" should be rejected`).toBe(false);
      }
    });

    it('rejette les slugs vides', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        slug: '',
      });

      expect(result.success).toBe(false);
    });
  });

  describe('3. Bornes des titres et descriptions', () => {
    it('accepte les titres aux limites exactes (3 et 120 caractères)', () => {
      const minTitle = { ...validFrontmatter, title: 'ABC' };
      const maxTitle = { ...validFrontmatter, title: 'A'.repeat(120) };

      expect(validateArticleData(minTitle).success).toBe(true);
      expect(validateArticleData(maxTitle).success).toBe(true);
    });

    it('rejette un titre trop court (< 3 caractères)', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        title: 'AB',
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'title')).toBe(true);
      }
    });

    it('rejette un titre trop long (> 120 caractères)', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        title: 'A'.repeat(121),
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'title')).toBe(true);
      }
    });

    it('accepte les descriptions aux limites exactes (10 et 300 caractères)', () => {
      const minDesc = { ...validFrontmatter, description: '1234567890' };
      const maxDesc = { ...validFrontmatter, description: 'D'.repeat(300) };

      expect(validateArticleData(minDesc).success).toBe(true);
      expect(validateArticleData(maxDesc).success).toBe(true);
    });

    it('rejette une description trop courte (< 10 caractères)', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        description: '123456789', // 9 caractères
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'description')).toBe(true);
      }
    });

    it('rejette une description trop longue (> 300 caractères)', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        description: 'D'.repeat(301),
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'description')).toBe(true);
      }
    });
  });

  describe('4. Validation des catégories strictes', () => {
    it('accepte toutes les catégories valides définies dans ARTICLE_CATEGORIES', () => {
      for (const cat of ARTICLE_CATEGORIES) {
        const result = validateArticleData({
          ...validFrontmatter,
          category: cat,
        });
        expect(result.success, `Category "${cat}" should be valid`).toBe(true);
      }
    });

    it('rejette une catégorie non autorisée', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        category: 'unknown-category' as unknown as ArticleCategory,
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'category')).toBe(true);
        expect(result.error.message).toContain('Category must be one of');
      }
    });
  });

  describe('5. Déduplication et validation des tags', () => {
    it('déduplique automatiquement les tags dupliqués en conservant les uniques', () => {
      const withDuplicateTags = {
        ...validFrontmatter,
        tags: ['combat', 'fleet', 'combat', 'tactics', 'fleet'],
      };

      const result = validateArticleData(withDuplicateTags);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.tags).toEqual(['combat', 'fleet', 'tactics']);
      }
    });

    it('rejette un tag de moins de 2 caractères', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        tags: ['valid', 'x'],
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path.startsWith('tags'))).toBe(true);
      }
    });

    it('rejette un tag de plus de 30 caractères', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        tags: ['valid', 'a'.repeat(31)],
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path.startsWith('tags'))).toBe(true);
      }
    });

    it('rejette une liste de tags vide', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        tags: [],
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'tags')).toBe(true);
      }
    });

    it('rejette une liste avec plus de 10 tags uniques', () => {
      const result = validateArticleData({
        ...validFrontmatter,
        tags: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11'],
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'tags')).toBe(true);
      }
    });

    it('rejette les doublons en mode strictTags', () => {
      const result = validateArticleData(
        {
          ...validFrontmatter,
          tags: ['combat', 'combat'],
        },
        { strictTags: true }
      );

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.details.some((d) => d.path === 'tags')).toBe(true);
        expect(result.error.message).toContain('Tags must be unique');
      }
    });
  });

  describe('6. Validation de l auteur et dates ISO', () => {
    it('rejette un auteur contenant des balises ou caractères suspects', () => {
      const suspiciousAuthors = [
        '<script>alert(1)</script>',
        'admin" --',
        'User/Root',
      ];

      for (const author of suspiciousAuthors) {
        const result = validateArticleData({ ...validFrontmatter, author });
        expect(result.success, `Author "${author}" should be rejected`).toBe(false);
      }
    });

    it('rejette les dates ISO invalides', () => {
      const invalidDates = [
        'not-a-date',
        '2026-13-45',
        '2026/03/01',
        'yesterday',
      ];

      for (const createdAt of invalidDates) {
        const result = validateArticleData({ ...validFrontmatter, createdAt });
        expect(result.success, `Date "${createdAt}" should be rejected`).toBe(false);
      }
    });
  });

  describe('7. ArticleRevisionSchema & validation des révisions', () => {
    const validRevision = {
      id: 'rev-2026-001',
      articleSlug: 'stellar-combat-tactics',
      revisionNumber: 2,
      author: 'Commander_Vance',
      createdAt: '2026-03-02T14:30:00.000Z',
      summary: 'Updated shield cycling timing formulas and fleet formations.',
      diff: {
        addedLines: 12,
        removedLines: 4,
        patch: '@@ -10,4 +10,12 @@',
      },
      changeType: 'update' as const,
    };

    it('valide une révision conforme', () => {
      const result = validateArticleRevision(validRevision);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.revisionNumber).toBe(2);
        expect(result.data.changeType).toBe('update');
      }
    });

    it('rejette un revisionNumber négatif ou non-entier', () => {
      expect(
        validateArticleRevision({ ...validRevision, revisionNumber: 0 }).success
      ).toBe(false);
      expect(
        validateArticleRevision({ ...validRevision, revisionNumber: -1 }).success
      ).toBe(false);
      expect(
        validateArticleRevision({ ...validRevision, revisionNumber: 1.5 }).success
      ).toBe(false);
    });

    it('rejette un résumé de révision trop court (< 3 caractères)', () => {
      const result = validateArticleRevision({
        ...validRevision,
        summary: 'ok',
      });

      expect(result.success).toBe(false);
    });

    it('rejette un changeType non valide', () => {
      const result = validateArticleRevision({
        ...validRevision,
        changeType: 'invalid_type' as unknown as 'minor_edit',
      });

      expect(result.success).toBe(false);
    });
  });

  describe('8. ArticleSchema complet et détails des erreurs', () => {
    it('valide un article complet avec contenu markdown', () => {
      const fullArticle = {
        ...validFrontmatter,
        content: '# Stellar Combat\n\nAlways protect your support frigates.',
        revisions: [],
      };

      const result = validateFullArticle(fullArticle);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.content).toContain('Stellar Combat');
      }
    });

    it('rejette un article avec contenu vide', () => {
      const fullArticle = {
        ...validFrontmatter,
        content: '',
      };

      const result = validateFullArticle(fullArticle);

      expect(result.success).toBe(false);
    });

    it('renvoie un objet d erreur structuré avec chemin et message', () => {
      const result = validateArticleData({
        slug: 'INVALID SLUG',
        title: 'X',
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(Array.isArray(result.error.details)).toBe(true);
        expect(result.error.details.length).toBeGreaterThan(0);
        expect(typeof result.error.message).toBe('string');
        const paths = result.error.details.map((d) => d.path);
        expect(paths).toContain('slug');
        expect(paths).toContain('title');
      }
    });
  });
});
