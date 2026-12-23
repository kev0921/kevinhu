# CLAUDE.md

This file provides guidance for AI assistants working on Kevin Hu's personal portfolio website.

## Project Overview

A personal portfolio website for Kevin Hu, a Computer Science student at the University of Toronto. The site showcases work experience, side projects, GitHub activity, and personal interests. It is live at [kevinhu04.netlify.app](https://kevinhu04.netlify.app/).

**Stack:** Next.js 14 (Pages Router) · TypeScript · Chakra UI v2 · Framer Motion · SWR · EmailJS · Spotify API · GitHub API

## Development Commands

```bash
npm run dev       # Start local dev server at http://localhost:3000
npm run build     # Production build (also runs next-sitemap via postbuild)
npm run start     # Start production server
npm run lint      # Run ESLint
```

> There are no automated tests in this project. Lint is the only automated check.

## Project Structure

```
/
├── src/
│   ├── pages/               # Next.js Pages Router (file = route)
│   │   ├── _app.tsx         # App entry: ChakraProvider + MainLayout + Meta
│   │   ├── _document.tsx    # Custom HTML document
│   │   ├── index.tsx        # Home page (/ route)
│   │   ├── experience.tsx   # /experience — Career & Education
│   │   ├── project.tsx      # /project — Side Projects
│   │   ├── github.tsx       # /github — Top GitHub repos (getStaticProps)
│   │   ├── contact.tsx      # /contact — EmailJS contact form (getStaticProps)
│   │   ├── 404.tsx          # Not-found page
│   │   └── api/
│   │       ├── spotify.js   # /api/spotify — Proxies Spotify "Now Playing" API
│   │       └── hello.ts     # Default Next.js stub
│   ├── components/
│   │   ├── section/         # Page-level section components
│   │   │   ├── ProfileSection.tsx    # Hero/intro with avatar and bio
│   │   │   ├── SpotifySection.tsx    # Currently playing Spotify widget
│   │   │   ├── TechStackSection.tsx  # Tech stack icon grid
│   │   │   ├── SideProjectSection.tsx# Project cards grid
│   │   │   ├── GithubSection.tsx     # GitHub repo cards
│   │   │   └── HobbySection.tsx      # Hobbies section
│   │   ├── NavBar.tsx        # Responsive navbar with color mode toggle
│   │   ├── Footer.tsx        # Site footer
│   │   ├── MainLayout.tsx    # NavBar + main + Footer wrapper
│   │   ├── Meta.tsx          # <head> SEO meta tags
│   │   ├── GlassCard.tsx     # Base card surface; `interactive` adds hover/focus styles
│   │   ├── SlideIn.tsx       # CSS entrance animation, staggered with `index`
│   │   ├── PageHeader.tsx    # Page title + subtitle
│   │   ├── SkillTags.tsx     # Wrapping list of skill/tech pills
│   │   ├── Logo.tsx          # Company/school logo on a white tile
│   │   ├── ProfileImage.tsx  # Round profile picture
│   │   ├── ExperienceItem.tsx # Card for an experience/education entry
│   │   ├── CompanyCard.tsx   # Legacy, unused
│   │   ├── GithubCard.tsx    # Reusable card for GitHub repos
│   │   ├── SideProjectCard.tsx # Reusable card for side projects
│   │   ├── StackCard.tsx     # Tech stack icon + link card
│   │   ├── ColorModeSwitcher.tsx # Dark/light toggle button
│   │   ├── Paragraph.tsx     # Styled paragraph wrapper
│   │   ├── SocialButton.tsx  # Social link button
│   │   └── ErrorMessage.tsx  # Inline form error display
│   ├── layout/
│   │   ├── theme.ts          # Chakra UI theme (dark mode default)
│   │   └── PageLayout.tsx    # Additional layout wrapper
│   ├── constant/
│   │   ├── index.tsx         # ALL site data: nav links, companies, educations,
│   │   │                     # sideProjects, techStacks, siteConfig, resume
│   │   └── getGithubRepos.ts # Fetches top-6 repos by stars via GitHub API
│   ├── types/                # TypeScript interfaces
│   │   ├── company.ts        # Company (experience/education entries)
│   │   ├── gitRepo.ts        # GitRepo (GitHub API response shape)
│   │   ├── project.ts        # Project (side project entries)
│   │   ├── spotify.ts        # SpotifySong
│   │   └── social.ts         # Social, TechStack
│   └── utils/
│       ├── motion.tsx        # Framer Motion wrappers: MotionBox, MotionFlex,
│       │                     # MotionText, MotionList, MotionImage
│       ├── capitalise.tsx    # String utility
│       └── animations/
│           └── page-transitions.tsx # PageSlideFade, StaggerChildren helpers
├── public/                   # Static assets (images, resume.pdf, sitemap, robots.txt)
├── styles/
│   ├── globals.css           # Global CSS + .waving-hand and .rotating animations
│   └── Home.module.css       # CSS module (minimal, legacy)
├── next.config.js            # Next.js config (reactStrictMode: true)
├── tsconfig.json             # TypeScript strict mode; src/ only
├── netlify.toml              # Netlify deployment (build: next build, publish: .next)
└── next-sitemap.config.js    # Sitemap config pointing to kevinhu04.netlify.app
```

## Key Conventions

### All Site Data Lives in `src/constant/index.tsx`

This is the single source of truth for all portfolio content. To update personal info, work history, projects, or tech stack — edit only this file:

- `menuLinks` — navigation items and routes
- `siteConfig` — author name, social links
- `resume` — resume PDF link
- `techStacks` — tech stack displayed on home page
- `companies` — work experience entries (also used for educations)
- `educations` — education entries
- `sideProjects` — project showcase cards

### Component Patterns

- Components are **functional React components** with TypeScript interfaces prefixed `I` (e.g., `IProfileSection`, `IMainLayout`).
- Chakra UI is used for all layout and styling. Avoid introducing Tailwind or plain CSS unless for global/animation purposes.
- Dark mode defaults to `dark` (set in `src/layout/theme.ts`). Colours that differ between modes are **semantic tokens** in that file (`text.secondary`, `card.bg`, `accent.text`, ...). Use a token, or add one, instead of `useColorModeValue`: tokens are CSS variables, so server-rendered HTML is correct in both modes.
- Pages are server-rendered. Avoid values that differ between server and client during render (`Math.random()`, `window`), which cause hydration errors.
- Use `variant="gradient"` (primary) and `variant="glass"` (secondary) for buttons.
- Internal links: `<Link as={NextLink} href="...">` or `<Button as={NextLink} href="...">`. Never nest a Chakra `Link` inside a `NextLink`; it renders an `<a>` inside an `<a>`.
- Clickable cards: `<LinkBox as={GlassCard} interactive>` with a `LinkOverlay` on the title, not `onClick`, so they work with a keyboard.
- Images: use `next/image`. The files in `public/` are large originals.
- Do not set `overflow: hidden` on `MainLayout`; it breaks the sticky navbar.
- Motion components from `src/utils/motion.tsx` wrap Chakra primitives to support Framer Motion props without passing them to the DOM.
- Animation variants are defined in `src/utils/animations/page-transitions.tsx`. Pages use the CSS-based `SlideIn` for entry animations, which respects `prefers-reduced-motion`. Entry animations must not start at `opacity: 0`: browsers delay animations when returning to a page, which left it blank.
- Do not put animated or `filter: blur()` elements behind content, or `backdrop-filter` on repeated cards. Together they froze the site on phones. Only the navbar uses `backdrop-filter`.

### API Routes

- **`/api/spotify`** — Server-side proxy for the Spotify "Now Playing" API. Uses environment variables for credentials. Returns `{ isPlaying: false }` when nothing is playing or on error.
- Data is fetched client-side on the home page using **SWR** (`useSWR("/api/spotify", fetcher)`).

### Static Props

Pages that need external data at build time use `getStaticProps`:
- `github.tsx` — fetches top-6 repos by star count from GitHub API
- `contact.tsx` — passes EmailJS credentials from environment to the component

### TypeScript

- Strict mode is enabled (`"strict": true` in tsconfig).
- All types are in `src/types/`. Add new types there rather than inline.
- The `src/pages/api/spotify.js` is intentionally plain JS (not TS) due to its legacy origin.

## Environment Variables

Required for full functionality. Create a `.env.local` file locally:

```env
# Spotify integration (home page "Now Playing" widget)
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=
NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=
NEXT_PUBLIC_SPOTIFY_REFRESH_TOKEN=

# GitHub integration (github page)
GITHUB_USERNAME=kev0921

# EmailJS (contact form)
EMAILJS_SERVICE_ID=
EMAILJS_USER_ID=
EMAILJS_TEMPLATE_ID=
```

The site degrades gracefully without Spotify credentials (shows "Not Listening"). Without EmailJS credentials the contact form shows an error with an email address to use instead.

## Deployment

### Netlify (primary, live site)

Configured via `netlify.toml`:
- Build command: `next build`
- Publish directory: `.next`

The `postbuild` script automatically regenerates `sitemap.xml` and `robots.txt` via `next-sitemap` after each production build.

### GitHub Pages (secondary, via CI)

`.github/workflows/nextjs.yml` runs on pushes to `main` and deploys a static export (`next export` → `./out`) to GitHub Pages. This workflow targets the `main` branch — the default development branch is `master`, so this workflow only fires if the project switches to a `main` branch. The live canonical site is on Netlify.

## Adding Content

### New Work Experience or Education Entry

Edit `src/constant/index.tsx`. Add an object to the `companies` or `educations` array following the `Company` type shape:

```ts
{
  title: "Company Name",
  alt: "Image alt text",
  url: "https://company.com",
  role: "Job Title",
  skills: ["React", "TypeScript"],
  period: "Month YYYY - Month YYYY",
  logo: "/companyLogo.png",  // place image in /public/
}
```

### New Side Project

Add an object to `sideProjects` in `src/constant/index.tsx` following the `Project` type:

```ts
{
  name: "Project Name",
  imageUrl: "/ProjectImage.png",  // place image in /public/
  alt: "Project Name",
  summary: "Short description of the project.",
  link: "https://github.com/kev0921/project",
  tech: ["React", "TypeScript"],
}
```

### New Page

1. Create `src/pages/new-page.tsx`
2. Add an entry to `menuLinks` in `src/constant/index.tsx`
3. Wrap the page content in `<Container maxW="container.lg" my={{ base: 8, md: 12 }} px={{ base: 4, md: 6 }}>` to stay consistent with other pages
4. Start with `<PageHeader title subtitle />` and wrap content in `SlideIn` for entry animations

## Notes for AI Assistants

- **Do not add a testing framework** unless explicitly requested. There are no tests and the project is simple enough not to need them at this stage.
- **Do not introduce Tailwind CSS**. Chakra UI is the styling system in use.
- **Keep all personal data in `src/constant/index.tsx`** — never hardcode personal info directly in components.
- **The `public/` folder contains multiple old resume PDFs** (`old_resume*.pdf`). The active resume is `resume.pdf`.
- **`src/pages/projects.tsx`** appears to be a duplicate/legacy of `github.tsx` and is not linked in the nav. Do not delete it without confirming with the owner.
- When adding images, place them directly in `public/` (not a subdirectory) to match the existing pattern.
