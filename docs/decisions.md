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

## Step 1: Tokens and base

- **All raw values live in `src/styles/tokens.css`.** Components only use `var(--token)`.
  One place to change the look, and an agent cannot sneak in a random color.
- **`/system` reads `tokens.css` at build time** (`src/lib/tokens.ts`), grouped by `group:` comments.
  There is no second list of tokens that could drift from the real one.
- **`/system` is in English only** and marks its content with `lang="en"`.
  Its readers are developers and reviewers. The site itself gets German and English in step 2.
- **`sass` is a dev dependency.**
  The stack uses SCSS Modules (`mixins.scss` for breakpoints); Next.js needs the package to compile them.
- **Fonts load as variable fonts, upright only.** Atkinson Hyperlegible Next with Latin and Latin Extended, Bricolage Grotesque with Latin.
  Italics are not used in the design, so they are not downloaded.
- **Hold shapes are inline SVG with a screw hole**, one shape per level (`components/Hold`).
  Shape, color and name always appear together, so color never carries meaning alone.
- **No build access to Google Fonts?** Build with `next build --webpack` and `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` pointing to local font files.
  The agent's sandbox has no route to Google; Vercel builds normally.
