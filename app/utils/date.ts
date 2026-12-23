import type { Locale } from '~/types/portfolio'

/**
 * Formats an ISO date string (e.g. "2026-12-15") into a short, readable date.
 */
export function formatArticleDate(dateStr: string, locale: Locale = 'en'): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return dateStr

  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed)
}

/**
 * Formats an ISO date string into Month + Year (e.g. "Dec 2026" / "Des 2026").
 */
export function formatProjectDate(dateStr: string, locale: Locale = 'en'): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return dateStr

  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(parsed)
}
