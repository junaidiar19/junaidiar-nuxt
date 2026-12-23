import {
  ACTIVITIES,
  AWARDS,
  BOOKS,
  CONTACT,
  EXPERIENCES,
  PORTFOLIO_START_YEAR,
  PROJECTS,
} from '~/data/portfolio'

export const usePortfolio = () => {
  const yearsOfExperience = new Date().getFullYear() - PORTFOLIO_START_YEAR

  return {
    contact: CONTACT,
    yearsOfExperience,
    experiences: EXPERIENCES,
    awards: AWARDS,
    projects: PROJECTS,
    activities: ACTIVITIES,
    books: BOOKS,
  }
}
