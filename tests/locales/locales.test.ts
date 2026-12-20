import { describe, expect, it } from 'vitest'
import { en } from '~/locales/en'
import { id } from '~/locales/id'

function getLeafKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return getLeafKeys(value as Record<string, unknown>, path)
    }
    return [path]
  })
}

describe('locales', () => {
  it('has matching keys between en and id dictionaries', () => {
    const enKeys = getLeafKeys(en as unknown as Record<string, unknown>).sort()
    const idKeys = getLeafKeys(id as unknown as Record<string, unknown>).sort()

    expect(idKeys).toEqual(enKeys)
  })

  it('has matching nav item ids and hero slide counts', () => {
    expect(id.nav.items.map(i => i.id)).toEqual(en.nav.items.map(i => i.id))
    expect(id.hero.slides.length).toBe(en.hero.slides.length)
  })
})
