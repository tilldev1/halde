# Halde

A website for a bouldering gym in Berlin Wedding, made for people who have never climbed.
Built with Next.js and Payload by a designer who directs coding agents.

**Live:** [halde-nu.vercel.app](https://halde-nu.vercel.app)
**Design system:** [halde-nu.vercel.app/system](https://halde-nu.vercel.app/system)
**Design case:** [gooddesignco.de/en/work/halde](https://gooddesignco.de/en/work/halde)

Halde is fictional. The gym, the people, prices and times are invented. Photos are from Unsplash.

| Phone | Desktop |
|---|---|
| ![Start page on a phone](docs/screenshots/step-10-de-390.jpg) | ![Start page on a desktop](docs/screenshots/step-10-de-1440.jpg) |

## Why this project

I am a web and UI designer. I read HTML and CSS well, and I do not write TypeScript or React myself.
I set the direction, write the rules, let a coding agent build, and review every step.
This repo shows that workflow on a real stack: the first 80 percent of a project, set up so a developer can take over.

## How I worked

**1. Design.** I started from my concept for Halde and developed it further. The idea: the wall is the system. Plywood is the background, route colors mean levels, holds are the markers, the hole grid of the wall sets the spacing, and sections grow into each other with an arc.

**2. Rules for the agent.** Before any code, I wrote [`AGENTS.md`](AGENTS.md): tokens, type, spacing, writing rules, a quality bar and how to work with branches and pull requests. The agent reads it before every task.

**3. Build.** Ten steps, one branch and one pull request per step, one preview URL per pull request. The plan is in [`docs/plan.md`](docs/plan.md), the pull requests are [here](https://github.com/tilldev1/halde/pulls?q=is%3Apr).

**4. Review.** Every pull request lists what changed, screenshots at 390 and 1440 px, what was tested and a checklist for review. Decisions a developer would ask about are in [`docs/decisions.md`](docs/decisions.md), the QA results in [`docs/qa.md`](docs/qa.md).

## What is in it

- A start page that follows a first-timer's questions: first visit in three steps, courses, prices, a voice from the gym, opening hours, how to get there, FAQ
- A weekly course schedule with day tabs and a beginners filter
- A price finder: three questions, one suggestion, calculated from the real prices
- A page per course and a request form (demo, nothing is sent or stored)
- [`/system`](https://halde-nu.vercel.app/system): tokens and components with their states, rendered from the same code as the site
- German and English
- Opening hours and prices editable in Payload, with both languages

## Built to last

- **Design tokens only.** Every color, size and duration lives in [`src/styles/tokens.css`](src/styles/tokens.css). Components use names, never raw values.
- **Content in one place.** Facts live in `src/content` with one field per language. `src/content/queries.ts` reads them from Payload when a database is set, otherwise from the files. A price appears once and every mention follows.
- **Works without JavaScript.** Schedule, price table, menu, FAQ and the request form all work with JavaScript turned off. Interaction is added on top.
- **Accessible.** WCAG 2.2 AA as the bar: axe with zero violations, keyboard support, visible focus, no information by color alone.
- **Fast.** Static pages, self-hosted fonts, modern build targets. Lighthouse mobile 91 to 98 for performance, 100 for accessibility and best practices.

## Stack

Next.js 16 (App Router), TypeScript, SCSS Modules with CSS custom properties, next-intl, Payload 3 with Postgres, Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without `DATABASE_URL` the site uses the content files and `/admin` is off.
With a Postgres `DATABASE_URL` in `.env`, Payload migrates and seeds itself on the first start; create the first admin user on `/admin`.

`npm run check` runs typecheck, lint and build.

## Structure

```
src/app/(site)/[locale]/   pages in German and English
src/app/(system)/system/   the design system page
src/app/(payload)/         Payload admin and API
src/components/            one folder per component
src/content/               typed content and the queries that read it
src/payload/               editable globals, seeding, revalidation
src/styles/tokens.css      design tokens
docs/                      plan, decisions, QA, content
```

## Credits

Photos on Unsplash: Beta Boulders, Nathan Cima, Declan Sun, Iori Ikeda.
Fonts: Bricolage Grotesque and Atkinson Hyperlegible Next (SIL Open Font License).
Design and direction: Till Gutsdorf, [GoodDesign](https://gooddesignco.de).
