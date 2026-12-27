# Personal Portfolio Website

A modern, professional, and responsive one-page portfolio website built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **Live Table**: Scripted illustration of VocalGrid's matching pipeline, inside its project card
- **Search** (in Tech Stack): Finds work, projects and education by technology or topic (`src/data/search.ts`)
- **About Me**: Professional bio and background
- **Tech Stack**: Clickable grid; each technology shows where it was used (`src/data/techEvidence.ts`)
- **Projects**: Featured projects (with a compact "more projects" row) and demo links
- **Experience & Education**: Shared timeline component
- **Contact Section**: Easy access to social links and email
- **Mobile Navigation**: Hamburger menu on small screens
- **Dark Theme**: Token-based palette (see `tailwind.config.ts` / `app/globals.css`)
- **Smooth Animations**: Framer Motion powered transitions and hover effects, respecting `prefers-reduced-motion`

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (Icons)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
personal-website/
├── app/
│   ├── globals.css              # Global styles, color tokens, Tailwind imports
│   ├── layout.tsx                # Root layout + SEO/OG metadata
│   └── page.tsx                  # Main portfolio page
├── public/assets/
│   ├── Ofek-Cofman-CV.pdf         # CV file for download
│   └── Profile.jpg
├── src/
│   ├── components/portfolio/     # Section components (Hero, About, Projects, Timeline, ...)
│   ├── data/portfolio.ts         # All page content (profile, tech stack, projects, experience, education)
│   └── types/portfolio.ts        # Shared content types
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Customization

The portfolio is designed to be easily customizable — all content lives in one typed data file:

- **Personal Information**: Edit `profile` in `src/data/portfolio.ts`
- **Projects**: Update the `projects` array in `src/data/portfolio.ts` (`featured: true` shows a full card; `false` shows a compact link in "More projects")
- **Tech Stack**: Modify `techStackByCategory` in `src/data/portfolio.ts`
- **Experience / Education**: Update the `experience` / `education` arrays in `src/data/portfolio.ts`
- **Styling**: Adjust color tokens in `app/globals.css` (CSS variables) and `tailwind.config.ts`

## Build for Production

```bash
npm run build
npm start
```

## License

Personal project - All rights reserved.
