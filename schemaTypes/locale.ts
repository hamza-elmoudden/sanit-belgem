import { defineType, defineField } from 'sanity'

// Supported languages — add more here if needed
export const SUPPORTED_LANGUAGES = [
  { id: 'en', title: 'English', isDefault: true },
  { id: 'fr', title: 'French' },
  { id: 'nl', title: 'Flemish (Belgium)' },
  { id: 'de', title: 'German' },
]

/**
 * localeString — single-line translated text
 * Usage:  type: 'localeString'
 */
export const localeString = defineType({
  name: 'localeString',
  title: 'Localized String',
  type: 'object',
  // Show the flag of the default language as the preview icon
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'string',
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: lang.isDefault ? (R) => R.required() : undefined,
    })
  ),
})

/**
 * localeText — multi-line translated text (textarea)
 * Usage:  type: 'localeText'
 */
export const localeText = defineType({
  name: 'localeText',
  title: 'Localized Text',
  type: 'object',
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'text',
      fieldset: lang.isDefault ? undefined : 'translations',
      validation: lang.isDefault ? (R) => R.required() : undefined,
    })
  ),
})

/**
 * Max-length validator for localeString / localeText fields.
 * `.max()` doesn't work on object types, so check each language value instead.
 * Usage:  validation: (R) => R.custom(maxLocaleLength(60))
 */
export const maxLocaleLength =
  (max: number) =>
  (value?: Record<string, unknown>): true | string => {
    if (!value) return true
    for (const lang of SUPPORTED_LANGUAGES) {
      const text = value[lang.id]
      if (typeof text === 'string' && text.length > max) {
        return `${lang.title} must be at most ${max} characters (currently ${text.length})`
      }
    }
    return true
  }

/**
 * localeSlug — one slug per language (source: the same language of `title`)
 * Usage:  type: 'localeSlug'
 */
export const localeSlug = defineType({
  name: 'localeSlug',
  title: 'Localized Slug',
  type: 'object',
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: 'slug',
      fieldset: lang.isDefault ? undefined : 'translations',
      options: {
        maxLength: 96,
        source: (doc: any) => doc?.title?.[lang.id] || doc?.title?.en || '',
      },
      validation: lang.isDefault ? (R) => R.required() : undefined,
    })
  ),
})

/**
 * localeKeywords — comma-separated keywords per language (one text field each)
 * Usage:  type: 'localeKeywords'
 */
export const localeKeywords = defineType({
  name: 'localeKeywords',
  title: 'Localized Keywords',
  type: 'object',
  fieldsets: [
    { name: 'translations', title: 'Translations', options: { collapsible: true } },
  ],
  fields: SUPPORTED_LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      // Plain comma-separated text (saves as you type). The frontend splits it on commas.
      type: 'text',
      rows: 2,
      description: lang.isDefault
        ? 'Separate keywords with commas, e.g. iptv, iptv subscription, premium iptv'
        : undefined,
      fieldset: lang.isDefault ? undefined : 'translations',
    })
  ),
})
