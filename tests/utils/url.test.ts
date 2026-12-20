import { describe, expect, it } from 'vitest'
import { getHostname } from '~/utils/url'

describe('getHostname', () => {
  it('extracts hostname from valid https URLs', () => {
    expect(getHostname('https://lms.bim.ac.id')).toBe('lms.bim.ac.id')
    expect(getHostname('https://zea-rent.spinotek.com/dashboard?tab=1')).toBe('zea-rent.spinotek.com')
  })

  it('returns the original string for malformed URLs', () => {
    expect(getHostname('not-a-valid-url')).toBe('not-a-valid-url')
  })
})
