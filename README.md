# Halde

A website for a bouldering gym in Berlin Wedding, made for people who have never climbed.
Built with Next.js and Payload by a designer who directs coding agents.

**Live:** [halde.vercel.app](https://halde.vercel.app) (link follows)
**Design case:** [gooddesignco.de/en/work/halde](https://gooddesignco.de/en/work/halde)

Halde is fictional. The gym, the people, prices and times are invented. Photos are from Unsplash.

## Why this project

I am a web and UI designer. I read HTML and CSS well, and I do not write TypeScript or React myself.
I set the direction, write the rules, let a coding agent build, and review every step.
This repo shows that workflow on a real stack: the first 80 percent of a project, set up so a developer can take over.

## How I worked

**1. Design.** I started from my concept for Halde and developed it further. The idea: the wall is the system. Plywood is the background, route colors mean levels, holds are the markers, the hole grid of the wall sets the spacing.

**2. Rules for the agent.** Before any code, I wrote [`AGENTS.md`](AGENTS.md): tokens, type, spacing, writing rules, a quality bar and how to work with branches and pull requests. The agent reads it before every task.

**3. Build.** One step per branch, one pull request per step, one preview URL per pull request. The plan is in [`docs/plan.md`](docs/plan.md).

**4. Review.** I reviewed every preview on phone and desktop, with the keyboard and with reduced motion, and asked for fixes in the pull request. Decisions a developer would ask about are in [`docs/decisions.md`](docs/decisions.md).

## What is in it

- Start page that follows a first-timer's questions
- Course schedule by day, filterable to beginner courses
- Price finder: three questions, one recommendation
- A page per course and a trial session request (demo, nothing is sent)
- [`/system`](https://halde.vercel.app/en/system): tokens and components, rendered from the same code as the site
- German and English
- Payload admin to edit courses, prices and opening hours

## Stack

Next.js 16 (App Router), TypeScript, SCSS Modules with CSS custom properties, next-intl, Payload 3, Postgres on Neon, Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run check` runs typecheck, lint and build.

## Structure

```
src/app/[locale]/     pages
src/components/       one folder per component
src/content/          typed content, later served by Payload
src/styles/tokens.css design tokens
docs/                 plan, decisions, content
```

## Quality bar

WCAG 2.2 AA, Lighthouse mobile 95 or more, works without JavaScript, checked at five widths. Details in [`AGENTS.md`](AGENTS.md#quality-bar).

## Credits

Photos: [names follow, Unsplash]. Fonts: Bricolage Grotesque, Atkinson Hyperlegible Next (SIL Open Font License).
Design and direction: Till Gutsdorf, [GoodDesign](https://gooddesignco.de).
