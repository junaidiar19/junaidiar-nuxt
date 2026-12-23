import { describe, expect, it } from 'vitest'
import { decodeJwt, formatJson, toCamelCase, toSlug, toSnakeCase } from '~/utils/devTools'

describe('devTools', () => {
  it('formats valid JSON and reports invalid JSON', () => {
    const ok = formatJson('{"a":1}', 2)
    expect(ok.valid).toBe(true)
    expect(ok.output).toBe('{\n  "a": 1\n}')

    const bad = formatJson('{a:1}')
    expect(bad.valid).toBe(false)
    expect(bad.error).toBeTruthy()
  })

  it('decodes a valid JWT and rejects malformed tokens', () => {
    const sample =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiSnVuYWlkaSJ9.signature'
    const decoded = decodeJwt(sample)
    expect(decoded.valid).toBe(true)
    expect(decoded.header).toContain('HS256')
    expect(decoded.payload).toContain('Junaidi')

    expect(decodeJwt('invalid').valid).toBe(false)
  })

  it('converts strings to slug, snake_case, and camelCase', () => {
    expect(toSlug('Modular Backend Architecture!')).toBe('modular-backend-architecture')
    expect(toSnakeCase('Modular Backend Architecture')).toBe('modular_backend_architecture')
    expect(toCamelCase('Modular Backend Architecture')).toBe('modularBackendArchitecture')
  })
})
