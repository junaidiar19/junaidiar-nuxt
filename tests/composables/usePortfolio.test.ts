import { describe, expect, it } from 'vitest'
import { usePortfolio } from '~/composables/usePortfolio'

describe('usePortfolio', () => {
  it('returns valid contact details and non-empty collections', () => {
    const { contact, yearsOfExperience, experiences, projects, activities, books } = usePortfolio()

    expect(yearsOfExperience).toBeGreaterThanOrEqual(7)
    expect(contact.email).toContain('@')
    expect(contact.whatsappUrl).toMatch(/^https:\/\/wa\.me\//)

    expect(experiences.length).toBeGreaterThan(0)
    expect(projects.length).toBeGreaterThan(0)
    expect(activities.length).toBeGreaterThan(0)
    expect(books.length).toBeGreaterThan(0)
  })

  it('ensures every experience and project has both id and en translations', () => {
    const { experiences, projects, activities } = usePortfolio()

    for (const exp of experiences) {
      expect(exp.companyDesc.id.length).toBeGreaterThan(0)
      expect(exp.companyDesc.en.length).toBeGreaterThan(0)
      expect(exp.points.id.length).toBeGreaterThan(0)
      expect(exp.points.en.length).toBeGreaterThan(0)
    }

    for (const project of projects) {
      expect(project.problem.id.length).toBeGreaterThan(0)
      expect(project.problem.en.length).toBeGreaterThan(0)
      expect(project.solution.id.length).toBeGreaterThan(0)
      expect(project.solution.en.length).toBeGreaterThan(0)
    }

    for (const activity of activities) {
      expect(activity.title.id.length).toBeGreaterThan(0)
      expect(activity.title.en.length).toBeGreaterThan(0)
    }
  })
})
