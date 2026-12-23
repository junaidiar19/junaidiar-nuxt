import { describe, expect, it } from 'vitest'
import {
  analyzeText,
  buildWhatsappLink,
  formatBytes,
  formatTimer,
  generatePassword,
  getPasswordStrength,
  normalizeWhatsappPhone,
} from '~/utils/generalTools'

describe('generalTools', () => {
  it('normalizes Indonesian and international WhatsApp numbers and builds wa.me links', () => {
    expect(normalizeWhatsappPhone('0823-5210-6596')).toBe('6282352106596')
    expect(normalizeWhatsappPhone('+62 812 3456 7890')).toBe('6281234567890')
    expect(normalizeWhatsappPhone('')).toBe('')

    expect(buildWhatsappLink('08123456789', 'Halo Junaidi!')).toBe(
      'https://wa.me/628123456789?text=Halo%20Junaidi!',
    )
    expect(buildWhatsappLink('08123456789')).toBe('https://wa.me/628123456789')
  })

  it('generates passwords matching length and evaluates strength', () => {
    const pw = generatePassword({
      length: 18,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
    })
    expect(pw).toHaveLength(18)
    expect(getPasswordStrength(pw).score).toBeGreaterThanOrEqual(3)
    expect(getPasswordStrength('abc').label).toBe('weak')
  })

  it('analyzes text statistics accurately', () => {
    const stats = analyzeText('Hello world. This is a test!\n\nSecond paragraph here.')
    expect(stats.words).toBe(9)
    expect(stats.sentences).toBe(3)
    expect(stats.paragraphs).toBe(2)
    expect(stats.readingMinutes).toBe(1)

    expect(analyzeText('   ').words).toBe(0)
  })

  it('formats bytes and timer countdown strings', () => {
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(2048)).toBe('2.0 KB')
    expect(formatTimer(1500)).toBe('25:00')
    expect(formatTimer(65)).toBe('01:05')
  })
})
