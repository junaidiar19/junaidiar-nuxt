# Junaidiar Portfolio — High-End Nuxt Portfolio

![Junaidiar Portfolio Overview](public/img/og-image.jpeg)

A premium, high-performance professional portfolio built with the latest Nuxt ecosystem. Designed for high-authority branding, showcasing expertise in Backend Engineering, System Architecture, and Engineering Leadership.

## 🚀 Technical Architecture

This application is engineered using a modern, elite tech stack following strict clean code principles and best practices:

- **Core Framework**: [Nuxt 4.x](https://nuxt.com) (Vue 3 + SSR)
- **Styling Engine**: [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite` (Modern utility-first architecture)
- **State Management**: Nuxt `useState` composables (SSR-safe reactive global state)
- **Icons**: [Devicons](https://devicon.dev) + [Font Awesome 6](https://fontawesome.com)
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) + [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts)
- **Workflow**: Elite AI-Augmented Development (Human-in-the-Loop Methodology)

## ✨ Key Professional Sections

The landing page is architected into several high-impact sections to deliver a seamless narrative:

1. **Hero Section**: High-converting header with interactive profile branding and rotating role titles.
2. **Professional Journey**: Origin story and career path with visual milestone cards.
3. **Expertise Pillars**: Dynamic categorization of core technical and strategic skills.
4. **AI-Augmented Workflow**: Transparent look into the modern methodology used to deliver high-quality code at speed.
5. **Beyond the Code**: A visual gallery of social engagements, speaking events, and professional visits.
6. **Experience & Projects**: Detail-oriented showcase using a Problem-Solution-Impact framework.
7. **Mindset & Growth Library**: A minimalist digital bookshelf reflecting intellectual foundations.

## 🌍 Multi-Language Support

Built-in support for **Bahasa Indonesia** and **English**, powered by Nuxt `useState` for instantaneous language switching without page reloads — persistent across navigation via `localStorage`.

## 🛠️ Development & Installation

### Prerequisites
- Node.js 20+
- NPM

### Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/junaidiar19/junaidiar-nuxt.git
   cd junaidiar-nuxt
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚙️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🏗️ Project Structure

```
app/
├── app.vue                   # Root app entry
├── pages/
│   └── index.vue             # Main landing page
├── composables/
│   ├── useLang.ts            # Language toggle (ID/EN) state
│   └── usePortfolio.ts       # All portfolio data (experiences, projects, etc.)
├── components/
│   ├── LandingNavbar.vue     # Sticky navbar with mobile menu
│   ├── LandingHero.vue       # Hero with rotating role text
│   ├── LandingJourney.vue    # About / origin story
│   ├── LandingExpertise.vue  # Technical & strategic pillars
│   ├── LandingAiWorkflow.vue # AI workflow methodology
│   ├── LandingActivities.vue # Photo gallery horizontal slider
│   ├── LandingExperiences.vue# Work experience horizontal slider
│   ├── LandingProjects.vue   # Featured projects with alternating layout
│   ├── LandingBookshelf.vue  # Book collection with 3D hover effect
│   ├── LandingCta.vue        # Contact / CTA section
│   ├── LandingFooter.vue     # Footer with social links
│   └── LandingFloatingCta.vue# Floating WhatsApp button (mobile)
└── assets/
    └── css/main.css          # Global styles & design tokens
```

## 🎨 Design Philosophy

The design focuses on **Seamless Transitions**, **Glassmorphism**, and **Premium Typography**. It utilizes a hybrid approach of white-themed sections for readability and dark-themed sections for high-impact callouts and authority.

---

**Developed with ❤️ by [Junaidi Abdul Rahman](https://linkedin.com/in/junaidi-abdul-rahman-207b27151/)**
