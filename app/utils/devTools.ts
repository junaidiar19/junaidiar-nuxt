export interface JsonFormatResult {
  valid: boolean
  output: string
  error?: string
}

export interface JwtDecodeResult {
  valid: boolean
  header?: string
  payload?: string
  error?: string
}

export function formatJson(input: string, indent = 2): JsonFormatResult {
  if (!input.trim()) {
    return { valid: true, output: '' }
  }
  try {
    const parsed = JSON.parse(input)
    return {
      valid: true,
      output: JSON.stringify(parsed, null, indent),
    }
  } catch (err) {
    return {
      valid: false,
      output: '',
      error: err instanceof Error ? err.message : 'Invalid JSON',
    }
  }
}

export function decodeBase64(input: string): string {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=')
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function decodeJwt(token: string): JwtDecodeResult {
  const trimmed = token.trim()
  if (!trimmed) {
    return { valid: false, error: 'Token is empty' }
  }

  const parts = trimmed.split('.')
  if (parts.length < 2) {
    return { valid: false, error: 'Invalid JWT format (expected header.payload.signature)' }
  }

  try {
    const header = JSON.stringify(JSON.parse(decodeBase64(parts[0]!)), null, 2)
    const payload = JSON.stringify(JSON.parse(decodeBase64(parts[1]!)), null, 2)
    return { valid: true, header, payload }
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : 'Failed to decode JWT',
    }
  }
}

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
}

export function toSnakeCase(input: string): string {
  return input
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toLowerCase()
}

export function toCamelCase(input: string): string {
  const words = input
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[\s_-]+/)
    .filter(Boolean)

  return words
    .map((word, index) => {
      const lower = word.toLowerCase()
      return index === 0 ? lower : lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join('')
}
