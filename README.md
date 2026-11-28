# Aruthra V.S. — Portfolio Website

[![Portfolio CI](https://github.com/aruthra03v30/aruthra-s-data-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/aruthra03v30/aruthra-s-data-studio/actions/workflows/ci.yml)

A responsive personal portfolio built with React and TypeScript. It presents Aruthra V.S.'s education, skills, projects, experience, achievements, and contact details, with a dedicated printable resume page.

## Features

- Responsive single-page portfolio with navigation to Home, About, Skills, Projects, Experience, Achievements, and Contact
- Project cards with details and GitHub repository links
- Recruiter Mode panel
- Dedicated resume page at `/resume`, with a print / save-as-PDF action
- Contact form with client-side validation that opens a pre-filled email using the visitor's default mail application
- Page metadata and structured profile information
- Keyboard skip link, semantic sections, and reduced-motion-aware UI components

## Tech stack

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Radix UI and Lucide React
- TanStack Query
- Recharts and supporting UI libraries

## Run locally

### Requirements

- Node.js 22 (recommended)
- npm

### Steps

```bash
git clone https://github.com/aruthra03v30/aruthra-s-data-studio.git
cd aruthra-s-data-studio
npm install
npm run dev
```

Open the local URL printed in your terminal.

### Useful commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production application |
| `npm run build:dev` | Build using development mode |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source files with Prettier |

## Routes

| Route | Description |
|---|---|
| `/` | Main portfolio |
| `/resume` | Printable resume page |

## Contact form behaviour

The contact form validates the visitor's name, email address, and message in the browser. On successful validation it opens a `mailto:` link with a pre-filled subject and message. It does **not** send messages to a server or store submissions. The visitor needs a configured email application to send the message.

## Configuration

The portfolio's main profile content is maintained in `src/data/portfolio.ts`. Update this file when changing profile details, skills, project descriptions, experience, or contact information.

No external database or API configuration is required for the current portfolio flow. Do not commit API keys, passwords, or other secrets if integrations are added later.

## Automated build check

GitHub Actions is configured to install dependencies and run `npm run build` on pushes and pull requests targeting `main`. Check the **Actions** tab or the badge above for the latest result.

A successful build confirms that the production bundle can be generated; it does not replace manual browser testing of links, mobile layout, form behaviour, or the resume print view.

## Project documentation

The original portfolio design and content brief is preserved in [PROJECT_BRIEF.md](./PROJECT_BRIEF.md).

## Author

**Aruthra V.S.**  
MCA Candidate | Data Analyst | Technology Enthusiast

- GitHub: [aruthra03v30](https://github.com/aruthra03v30)
- LinkedIn: [V. S. Aruthra](https://www.linkedin.com/in/v-s-aruthra-b262822a6)

---

*Keep the portfolio content accurate and update project claims only when the corresponding work is implemented and can be demonstrated.*
