# Decisions

One line for the decision, one line for the reason. Newest at the bottom.

## Step 0: Setup

- **Next.js 16.5 with create-next-app defaults** (App Router, TypeScript, ESLint, `src/`, Turbopack).
  Standard setup, so any Next.js developer finds their way around.
- **No Tailwind.** SCSS Modules and CSS custom properties instead.
  The designer reads plain CSS, and tokens stay visible in one file.
- **`cacheComponents` stays on** as generated.
  It is the Next.js 16 default for new projects; we revisit it if Payload needs otherwise.
- **`AGENTS.md` holds our rules, `CLAUDE.md` only imports it.**
  One source of rules for every coding agent.
- **The Next.js block at the end of `AGENTS.md` stays**, even though it uses a dash.
  `next dev` writes it back on every start; removing it only creates noise in diffs.
- **The placeholder page is not indexed** (`robots: noindex`) until step 10.
  A half-built page should not show up in search.
