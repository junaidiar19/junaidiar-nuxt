export interface PasswordOptions {
  length: number
  uppercase: boolean
  lowercase: boolean
  numbers: boolean
  symbols: boolean
}

export interface PasswordStrength {
  score: 1 | 2 | 3 | 4
  label: 'weak' | 'medium' | 'strong' | 'veryStrong'
}

export interface TextStats {
  words: number
  characters: number
  charactersNoSpaces: number
  sentences: number
  paragraphs: number
  readingMinutes: number
  speakingMinutes: number
}

/**
 * Normalizes a phone number string for WhatsApp wa.me links.
 * Converts leading `0` to Indonesian country code `62`.
 */
export function normalizeWhatsappPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`
  }
  return digits
}

/**
 * Builds a https://wa.me link with an optional encoded pre-filled message.
 */
export function buildWhatsappLink(phone: string, message = ''): string {
  const normalized = normalizeWhatsappPhone(phone)
  if (!normalized) return ''
  const base = `https://wa.me/${normalized}`
  const trimmed = message.trim()
  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base
}

/**
 * Generates a cryptographically random password matching the selected character sets.
 */
export function generatePassword(options: PasswordOptions): string {
  const pools: string[] = []
  if (options.uppercase) pools.push('ABCDEFGHJKLMNPQRSTUVWXYZ')
  if (options.lowercase) pools.push('abcdefghijkmnopqrstuvwxyz')
  if (options.numbers) pools.push('23456789')
  if (options.symbols) pools.push('!@#$%^&*-_=+?')

  if (pools.length === 0) {
    pools.push('abcdefghijkmnopqrstuvwxyz')
  }

  const allChars = pools.join('')
  const length = Math.max(4, Math.min(64, options.length))
  const randomValues = new Uint32Array(length)

  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(randomValues)
  } else {
    for (let i = 0; i < length; i++) {
      randomValues[i] = Math.floor(Math.random() * 0xffffffff)
    }
  }

  const result: string[] = []
  for (let i = 0; i < length; i++) {
    const pool = i < pools.length ? pools[i]! : allChars
    result.push(pool.charAt(randomValues[i]! % pool.length))
  }

  // Fisher-Yates shuffle so guaranteed pool characters aren't always at the front
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomValues[i]! % (i + 1)
    const tmp = result[i]!
    result[i] = result[j]!
    result[j] = tmp
  }

  return result.join('')
}

/**
 * Evaluates password strength into 4 levels.
 */
export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return { score: 1, label: 'weak' }

  let points = 0
  if (password.length >= 8) points++
  if (password.length >= 12) points++
  if (password.length >= 16) points++
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) points++
  if (/\d/.test(password)) points++
  if (/[^A-Za-z0-9]/.test(password)) points++

  if (points <= 2) return { score: 1, label: 'weak' }
  if (points <= 3) return { score: 2, label: 'medium' }
  if (points <= 4) return { score: 3, label: 'strong' }
  return { score: 4, label: 'veryStrong' }
}

/**
 * Analyzes text for word, character, sentence, paragraph, and time metrics.
 */
export function analyzeText(text: string): TextStats {
  const trimmed = text.trim()
  if (!trimmed) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingMinutes: 0,
      speakingMinutes: 0,
    }
  }

  const words = trimmed.split(/\s+/).filter(Boolean).length
  const characters = text.length
  const charactersNoSpaces = text.replace(/\s/g, '').length
  const sentences = trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0).length
  const paragraphs = trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0).length

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    speakingMinutes: Math.max(1, Math.ceil(words / 130)),
  }
}

/**
 * Formats byte size into human-readable KB / MB.
 */
export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  return `${(kb / 1024).toFixed(2)} MB`
}

/**
 * Formats seconds into MM:SS countdown string.
 */
export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
