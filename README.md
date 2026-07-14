# INSPIRE Environmental — Premium Website Rebuild

A cinematic, modern rebuild of [inspireenvironmental.com](https://www.inspireenvironmental.com) that preserves the
company's brand, messaging, services, and content while elevating the experience with premium design and motion.

**Same company, five years ahead.**

## Stack

- **React 19 + Vite + TypeScript** — strict typing, code-split routes
- **Tailwind CSS v4** — CSS-first design tokens matching the extracted brand palette
- **Framer Motion** — scroll reveals, split-text masks, parallax, page transitions, crossfade carousels
- **Lenis** — smooth scrolling (`?no-lenis` query param disables it for testing)
- **React Router 7** — full multi-page information architecture
- **Lucide Icons**

## Brand system (extracted from the live site)

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#000000` | primary text |
| `abyss` | `#04120f` | cinematic dark sections |
| `mint` | `#1de0b1` | primary accent / buttons |
| `mint-bright` | `#54ffd6` | hover / glow accent |
| `foam` | `#eff8f6` | pale section background |
| `mist` | `#707070` | secondary text |
| `tide` | `#52a5db` | supporting blue |

Typography: **Lato** (brand face) with **Manrope** for numeric display accents. Buttons are the brand's
pill shape with uppercase letter-spaced labels.

## Structure

```
src/
  data/          # all site content as typed data (expertise, sectors, services, projects, team, resources)
  components/
    ui/          # Button, Reveal/Stagger, SplitText, ParallaxImage, Counter, Marquee, SectionHeading
    layout/      # Navbar (mega-menu), Footer, SmoothScroll, ScrollProgress, PageTransition
    sections/    # PageHero, CtaBanner, DetailTemplate, RelatedRails (services/projects/resources/staff)
    home/        # Hero, WhatWeDo, ExpertiseList, Sectors, Clients, FeaturedProjects, …
  pages/         # one file per route group, lazy-loaded
public/
  images/        # 130+ assets mirrored from the live site (referenced by URL, never inlined)
  logos/         # brand SVGs + client logos
  videos/        # placeholder dir — see README inside for the video hero upgrade path
```

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build (typechecked)
```

## Notes

- All copy is verbatim from the live site (messaging, services, projects, team, contact details).
- Forms (contact, newsletter) are frontend-only mocks — wire `onSubmit` handlers to your backend/Gravity Forms endpoint.
- Animations respect `prefers-reduced-motion`.
- Ambient glows use radial gradients (not gaussian blurs) so paints stay cheap on mid-range devices.
