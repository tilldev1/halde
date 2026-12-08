# AGENTS.md

Rules for coding agents working on Halde. Read this file before every task.
If a rule gets in your way, stop and ask. Do not work around it.

## What this is

Halde is a fictional bouldering gym in Berlin Wedding. The website is made for people who have never climbed.
It answers their questions in the order they come up, from "Am I in the right place?" to "How do I start?".

Scope:
- Start page: first visit in three steps, course schedule, price finder, opening hours, getting there, FAQ
- One page per course
- Trial session request (form)
- `/system`: the design system, rendered from the same tokens and components as the site
- German and English, German is the default
- Opening hours and prices editable in Payload

Out of scope: accounts, payments, real bookings, a blog, anything not listed above.

## Stack

- Next.js 16, App Router, TypeScript in strict mode
- Server Components by default. Client Components only for interaction (schedule, price finder, menu, language switch). Keep them small and put `"use client"` at the top.
- Styling: SCSS Modules per component, CSS custom properties for tokens. No Tailwind, no CSS-in-JS, no UI kits.
- i18n: next-intl, routes `/de` and `/en`
- Fonts: `next/font/google`, self-hosted at build time. No requests to Google at runtime.
- Images: `next/image` with explicit `sizes`
- Motion: CSS first. The `motion` package only if CSS cannot do it, and only after asking.
- CMS: Payload 3 inside the same Next.js app, Postgres on Neon, localized fields. Only opening hours and prices are editable. Components read content through `src/content/queries.ts`, never from Payload directly.
- `cacheComponents` is off until Payload supports it. Pages are prerendered and revalidated on edit.
- Hosting: Vercel. Every pull request gets a preview URL.
- No new dependency without asking. If one is approved, explain in the PR why it is needed.

## Folder structure

```
src/
  app/[locale]/          pages
  components/<Name>/     <Name>.tsx, <Name>.module.scss, index.ts
  content/               typed content; Payload replaces it later with the same shape
  i18n/                  routing, messages/de.json, messages/en.json
  styles/                tokens.css, base.css, mixins.scss
docs/                    plan.md, decisions.md, content.md
```

- One component per folder. Components get data through props. Presentational components never fetch data.
- PascalCase for components, camelCase for functions and variables, kebab-case for other files.
- No barrel magic beyond one `index.ts` per component folder.

## Design concept: the wall is the system

Everything visual comes from a real bouldering wall.

- **Plywood** is the page background. **Chalk** white is for surfaces like cards and forms.
- **Route colors mean levels**, like in a real gym. Yellow is the first wall, orange is technique, pink is the next level. The same color marks a course in the schedule, on its course page and in the price finder. Nothing else gets these colors.
- **Petrol** is the action color: buttons, links, focus. It is the only color that carries white text.
- **Holds** are the markers. Each level has one hold shape (SVG in `components/Hold`). Shape plus color plus name, never color alone.
- **The hole grid** of the wall (T-nuts) is the spacing grid. A subtle dot pattern on plywood surfaces may show it. Spacing follows the 4 px base below.
- **Arcs**: sections may grow into the next one with a soft arc, a nod to the original concept. One arc per transition, no other decorative shapes.
- Photos show ordinary people, not pro climbers.

## Tokens

Use tokens only. No raw hex, px, rem or ms values in components.
If a value is missing, add a token to `src/styles/tokens.css` and mention it in the PR.

### Color

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--color-plywood` | `#EDE1CB` | page background | |
| `--color-chalk` | `#FAF7F1` | cards, forms, surfaces | |
| `--color-ink` | `#1B1A17` | text | 13.5:1 on plywood, 16.3:1 on chalk |
| `--color-ink-muted` | `#5E574C` | secondary text | 5.5:1 on plywood, 6.7:1 on chalk |
| `--color-petrol` | `#0B5560` | buttons, links, focus | chalk on petrol 7.9:1 |
| `--color-level-1` | `#F7C21B` | yellow, first wall | ink on it 10.5:1 |
| `--color-level-2` | `#F26A1B` | orange, technique | ink on it 5.7:1 |
| `--color-level-3` | `#F27BB0` | pink, next level | ink on it 6.8:1 |

- Level colors are fills only, always with ink text and a 2 px ink outline. Never use them as text color on light backgrounds (below 3:1).
- Focus ring: 3 px petrol, 3 px offset. On petrol backgrounds use chalk.

### Type

- `--font-display`: Bricolage Grotesque. Headlines, prices, numbers.
- `--font-text`: Atkinson Hyperlegible Next. Everything else. It was designed for readers with low vision, which fits a site made for beginners.

| Token | Size | Line height |
|---|---|---|
| `--text-display` | `clamp(3rem, 2rem + 5vw, 6.5rem)` | 0.95 |
| `--text-h1` | `clamp(2.25rem, 1.6rem + 3vw, 4rem)` | 1.0 |
| `--text-h2` | `clamp(1.75rem, 1.4rem + 1.6vw, 2.75rem)` | 1.05 |
| `--text-h3` | `1.375rem` | 1.2 |
| `--text-body` | `1.125rem` | 1.55 |
| `--text-small` | `0.9375rem` | 1.45 |

- Display and headlines: weight 700, letter spacing -0.02em. Body: weight 400, bold 700.
- Body text never below 18 px, nothing below 15 px. Line length max 65ch.
- Sentence case. No all caps for text longer than two words.
- Big headlines on mobile use line height 1 so ascenders and descenders do not touch. Hyphenation only for words with 12 or more characters.

### Space, layout, shape, motion

- Spacing, 4 px base: `--space-1` 0.25rem, `--space-2` 0.5rem, `--space-3` 0.75rem, `--space-4` 1rem, `--space-5` 1.5rem, `--space-6` 2rem, `--space-7` 3rem, `--space-8` 4rem, `--space-9` 6rem, `--space-10` 8rem
- Section padding: `--space-9` from 960 px, `--space-8` below
- Grid: 12 columns from 960 px, 4 columns below. Gutter `--space-5`. Max width 80rem. Side padding `clamp(1rem, 4vw, 3rem)`.
- Breakpoints, mobile first with `min-width`: 40rem, 60rem, 80rem
- Radius: `--radius-s` 6px (inputs), `--radius-m` 16px (cards), `--radius-round` 999px (buttons, chips)
- Motion: `--dur-fast` 150ms, `--dur-base` 250ms, `--dur-slow` 450ms, `--ease-out` `cubic-bezier(0.2, 0.8, 0.2, 1)`
- With `prefers-reduced-motion: reduce`: no transforms, no parallax, no autoplay. Every piece of content must work without motion.

## Writing rules

Apply to page copy, comments, commit messages, PRs and docs.

- No dashes as punctuation (no em dash, no en dash). Use a period, comma or colon.
- No filler words. Not "seamless", "elevate", "unlock", "nahtlos", "ganzheitlich".
- No eyebrows, no taglines above headlines, no numbered labels, no micro labels.
- Headlines make sense without the body text. No one-word headlines.
- German uses "du" and plain words. English uses American spelling.
- Invented content stays inside `docs/content.md`. Do not invent prices, times, names or quotes beyond it. The footer says once that Halde is fictional.

## Quality bar

A step is done only when all of this holds.

**Accessibility (WCAG 2.2 AA)**
- Landmarks, one `h1` per page, logical heading order, skip link
- Everything works with the keyboard. Visible focus everywhere.
- Schedule days are a real tab pattern (arrow keys, `aria-selected`) or plain buttons with `aria-pressed`. Pick one and document it in `docs/decisions.md`.
- Every input has a label. Errors are text, linked with `aria-describedby`.
- Touch targets at least 44 by 44 px
- `lang` matches the locale. Alt text describes what matters in the photo.
- No information by color alone
- axe: zero violations

**Performance**
- Lighthouse mobile: 95 or more in all four categories
- LCP under 2.0 s, CLS under 0.05, no layout shift from fonts
- Client JS per page under 100 kB gzipped (Payload admin excluded)

**Responsive**
- Check at 320, 390, 768, 1024 and 1440 px. No horizontal scrolling.

**Without JavaScript**
- All content is readable. The schedule shows the full week as a list. The price finder shows the price table.

**Code**
- `npm run check` passes: typecheck, lint, build
- No `any`, no unused code, no commented-out code, no `console.log`

**SEO**
- Title and description per page and locale, `hreflang`, Open Graph image, sitemap, robots

## How agents work here

1. Read `docs/plan.md` and work on the current step only.
2. Branch per step: `step/<number>-<name>`. Small commits with prefixes `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
3. Run `npm run check` before opening a pull request.
4. The PR description contains: what changed, why, screenshots at 390 and 1440 px, a review checklist for Till, open questions.
5. Never push to `main`. Till reviews the preview URL and merges.
6. Write decisions a developer would ask about into `docs/decisions.md`: one line for the decision, one for the reason.
7. Stop and ask before: a new dependency, a token change, work outside the current step, anything you would have to guess.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
