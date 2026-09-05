import { z } from 'zod';

/**
 * Supported wiki article categories.
 */
export const ARTICLE_CATEGORIES = [
  'guides',
  'builds',
  'lore',
  'database',
  'technologies',
  'codex',
  'news',
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

/**
 * Strict kebab-case regex:
 * Lowercase alphanumeric words separated by single hyphens.
 * No leading, trailing, or consecutive hyphens.
 */
export const KEBAB_CASE_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Unicode-friendly author name regex:
 * Supports international letters, digits, spaces, hyphens, dots, and underscores.
 */
export const AUTHOR_REGEX = /^[\p{L}\p{N}_\-. ]+$/u;

export const slugSchema = z
  .string({ message: 'Article slug is required and must be a string' })
  .trim()
  .min(1, 'Article slug cannot be empty')
  .max(100, 'Article slug must not exceed 100 characters')
  .regex(
    KEBAB_CASE_REGEX,
    'Slug must be valid kebab-case (lowercase alphanumeric words separated by single hyphens, e.g. "fleet-combat-guide")'
  );

export const titleSchema = z
  .string({ message: 'Title is required and must be a string' })
  .trim()
  .min(3, 'Title must be between 3 and 120 characters')
  .max(120, 'Title must be between 3 and 120 characters');

export const descriptionSchema = z
  .string({ message: 'Description is required and must be a string' })
  .trim()
  .min(10, 'Description must be between 10 and 300 characters')
  .max(300, 'Description must be between 10 and 300 characters');

export const categorySchema = z.enum(ARTICLE_CATEGORIES, {
  message: `Category must be one of: ${ARTICLE_CATEGORIES.join(', ')}`,
});

export const tagItemSchema = z
  .string({ message: 'Each tag must be a string' })
  .trim()
  .min(2, 'Each tag must be between 2 and 30 characters')
  .max(30, 'Each tag must be between 2 and 30 characters');

/**
 * Deduplicating tags schema: automatically trims and deduplicates tags,
 * ensuring 1 to 10 unique tags.
 */
export const tagsSchema = z
  .array(tagItemSchema, { message: 'Tags must be an array of strings' })
  .min(1, 'At least 1 tag is required')
  .transform((tags) => Array.from(new Set(tags)))
  .refine((tags) => tags.length <= 10, {
    message: 'Article cannot have more than 10 unique tags',
  });

/**
 * Strict tags schema: rejects duplicate tags explicitly instead of deduplicating.
 */
export const strictTagsSchema = z
  .array(tagItemSchema, { message: 'Tags must be an array of strings' })
  .min(1, 'At least 1 tag is required')
  .max(10, 'Article cannot have more than 10 tags')
  .refine((tags) => new Set(tags).size === tags.length, {
    message: 'Tags must be unique (no duplicates allowed)',
  });

export const authorSchema = z
  .string({ message: 'Author is required and must be a string' })
  .trim()
  .min(2, 'Author name must be between 2 and 64 characters')
  .max(64, 'Author name must be between 2 and 64 characters')
  .regex(
    AUTHOR_REGEX,
    'Author name contains invalid characters (only letters, numbers, spaces, hyphens, dots and underscores are allowed)'
  );

export const isoDateTimeSchema = z
  .string({ message: 'Date-time must be a string in ISO 8601 format' })
  .datetime({
    offset: true,
    message: 'Must be a valid ISO 8601 date-time string (e.g. "2026-09-05T12:00:00Z")',
  });

/**
 * Article Frontmatter Schema
 */
export const ArticleFrontmatterSchema = z.object({
  slug: slugSchema,
  title: titleSchema,
  description: descriptionSchema,
  category: categorySchema,
  tags: tagsSchema,
  author: authorSchema,
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
  draft: z.boolean().default(false),
});

export type ArticleFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;

/**
 * Strict frontmatter schema (strict duplicate tags rejection)
 */
export const StrictArticleFrontmatterSchema = ArticleFrontmatterSchema.extend({
  tags: strictTagsSchema,
});

/**
 * Revision change types
 */
export const REVISION_CHANGE_TYPES = [
  'create',
  'update',
  'delete',
  'rollback',
  'minor_edit',
] as const;

export type RevisionChangeType = (typeof REVISION_CHANGE_TYPES)[number];

export const RevisionDiffSchema = z.object({
  addedLines: z.number().int().nonnegative().optional(),
  removedLines: z.number().int().nonnegative().optional(),
  patch: z.string().optional(),
});

export type RevisionDiff = z.infer<typeof RevisionDiffSchema>;

/**
 * Article Revision Schema: tracks versioning, author, diffs, and timestamp.
 */
export const ArticleRevisionSchema = z.object({
  id: z
    .string({ message: 'Revision ID is required' })
    .trim()
    .min(1, 'Revision ID cannot be empty'),
  articleSlug: slugSchema,
  revisionNumber: z
    .number({ message: 'Revision number is required' })
    .int('Revision number must be an integer')
    .positive('Revision number must be positive (>= 1)'),
  author: authorSchema,
  createdAt: isoDateTimeSchema,
  summary: z
    .string({ message: 'Revision summary is required' })
    .trim()
    .min(3, 'Revision summary must be between 3 and 200 characters')
    .max(200, 'Revision summary must be between 3 and 200 characters'),
  diff: RevisionDiffSchema.optional(),
  content: z.string().min(1, 'Snapshot content cannot be empty').optional(),
  changeType: z.enum(REVISION_CHANGE_TYPES).default('minor_edit'),
});

export type ArticleRevision = z.infer<typeof ArticleRevisionSchema>;

/**
 * Full Article Schema (Frontmatter + Markdown Content + Revisions history)
 */
export const ArticleSchema = ArticleFrontmatterSchema.extend({
  content: z
    .string({ message: 'Article content is required' })
    .min(1, 'Article content cannot be empty'),
  revisions: z.array(ArticleRevisionSchema).default([]),
});

export type Article = z.infer<typeof ArticleSchema>;

/**
 * Detailed error reporting structures
 */
export interface ValidationErrorDetail {
  path: string;
  message: string;
  code: string;
}

export interface ValidationSuccess<T> {
  success: true;
  data: T;
  error?: never;
}

export interface ValidationFailure {
  success: false;
  data?: never;
  error: {
    message: string;
    details: ValidationErrorDetail[];
  };
}

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

export interface ValidateArticleOptions {
  strictTags?: boolean;
}

/**
 * Validates raw article frontmatter data and returns typed data or explicit detailed error.
 */
export function validateArticleData(
  raw: unknown,
  options?: ValidateArticleOptions
): ValidationResult<ArticleFrontmatter> {
  const schema = options?.strictTags
    ? StrictArticleFrontmatterSchema
    : ArticleFrontmatterSchema;

  const result = schema.safeParse(raw);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  const details: ValidationErrorDetail[] = result.error.issues.map((issue) => ({
    path: issue.path.join('.'),
    message: issue.message,
    code: issue.code,
  }));

  const summary = details
    .map((d) => (d.path ? `[${d.path}] ${d.message}` : d.message))
    .join('; ');

  return {
    success: false,
    error: {
      message: summary || 'Article validation failed',
      details,
    },
  };
}

/**
 * Validates raw revision data and returns typed revision or explicit error.
 */
export function validateArticleRevision(
  raw: unknown
): ValidationResult<ArticleRevision> {
  const result = ArticleRevisionSchema.safeParse(raw);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  const details: ValidationErrorDetail[] = result.error.issues.map((issue) => ({
    path: issue.path.join('.'),
    message: issue.message,
    code: issue.code,
  }));

  const summary = details
    .map((d) => (d.path ? `[${d.path}] ${d.message}` : d.message))
    .join('; ');

  return {
    success: false,
    error: {
      message: summary || 'Article revision validation failed',
      details,
    },
  };
}

/**
 * Validates raw complete article (frontmatter + body content).
 */
export function validateFullArticle(
  raw: unknown
): ValidationResult<Article> {
  const result = ArticleSchema.safeParse(raw);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  const details: ValidationErrorDetail[] = result.error.issues.map((issue) => ({
    path: issue.path.join('.'),
    message: issue.message,
    code: issue.code,
  }));

  const summary = details
    .map((d) => (d.path ? `[${d.path}] ${d.message}` : d.message))
    .join('; ');

  return {
    success: false,
    error: {
      message: summary || 'Full article validation failed',
      details,
    },
  };
}
