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

## Step 2: Frame

- **next-intl for German and English**, routes `/de` and `/en`, German as default.
  Widely used with the App Router, typed message keys, and both languages are prerendered as static pages.
- **`src/proxy.ts` picks the language for `/`** from the browser and a cookie.
  Next.js 16 calls middleware "proxy"; next-intl's middleware plugs in there.
- **Two root layouts with route groups:** `(site)/[locale]` for the site, `(system)` for `/system`.
  `/system` stays English and outside the language routes, as agreed.
- **The mobile menu is a native `<details>` element.**
  It opens with keyboard and touch and works without JavaScript. The only client component so far is the language switch, which needs the current path.
- **The header shows the navigation twice in the markup** (row on wide screens, disclosure on small ones). One copy is always `display: none`, so screen readers find exactly one.
- **The navigation links to anchors on the start page** (`/#first-visit` and so on). The sections arrive in step 3. The trial session button points to the first visit section until the request page exists in step 6.
- **Legal links point to gooddesignco.de.** Halde is a portfolio project by Till Gutsdorf, so his imprint applies.
- **SCSS can `@use "mixins"` from anywhere** (`sassOptions.loadPaths` in `next.config.ts`).
  No fragile relative paths like `../../styles`.
- **Known warning:** Next.js has no fallback metrics for Atkinson Hyperlegible Next yet. We measure layout shift from fonts in the QA step and switch to `display: "optional"` if needed.

## Step 3: Start page

- **Content lives in typed files** (`src/content/*.ts`) with one field per language (`{ de, en }`).
  Payload's localized fields return the same shape, so step 9 swaps the source, not the components.
- **UI text lives in `messages/*.json`, facts live in `src/content`.** Prices, times and courses exist once; both languages and every section read them from there.
- **Courses and prices render as plain HTML first** (cards and a table). The schedule and the price finder in steps 4 and 5 add interaction on top, so the page still works without JavaScript.
- **Sections grow into each other with a CSS arc** (`Section` with `arc`). A half ellipse in the section's own color, no SVG, no image.
- **The hole grid shows as a dot pattern in the hero** (`hole-grid` mixin, new `texture` tokens).
- **Photos are arches** (new `--radius-arch` token), a nod to the arcs between sections.
- **FAQ and menu use `<details>`.** Native, accessible, no JavaScript.
- **New tokens:** `--dot-color`, `--dot-size`, `--dot-gap`, `--radius-arch`, `--arc-height`.

## Step 4: Course schedule

- **The schedule is a tab pattern** (`role="tablist"`, arrow keys, Home and End, `aria-selected`, roving `tabIndex`).
  Seven days are seven views of the same list, which is what tabs are for. The beginners filter is a toggle button with `aria-pressed`.
- **Server prepares, client switches.** `Schedule` (server) builds the week with localized day names and times; `ScheduleView` (client) only holds the selected day and the filter.
- **Progressive enhancement:** the first render, and every render without JavaScript, shows the whole week as a list. After hydration it turns into tabs and opens today.
- **Short day names on small screens, full names from 60rem.** The full name is always in the accessible name.

## Step 5: Price finder

- **Three questions as radio groups in fieldsets** (how often, own shoes, reduced). Native radios, styled as pills, keyboard support from the browser.
- **The logic is one pure function** (`recommend` in `PriceFinderForm.tsx`): answers in, recommendation out. The break-even visit for the monthly pass is calculated from the prices, not written down, so it stays right when prices change.
- **The result is an `<output>` with `aria-live="polite"`**, so screen readers hear the new suggestion.
- **Prices are formatted on the server** and passed as text. The client needs no number formatting rules.
- **Without JavaScript the finder does not render**; the full price table below it covers everything.

## Step 6: Course pages and request form

- **One page per course** at `/[locale]/kurse/[slug]`, prerendered for both languages (`generateStaticParams`).
  Slugs and the path segment are German in both languages. Localized paths are possible with next-intl later, but not worth the extra config for four pages.
- **Components read courses only through `src/content/queries.ts`** (`getCourses`, `getCourse`). Payload can replace the inside of these functions without touching a component.
- **The request form is a Server Action with `useActionState`.** It validates on the server and works without JavaScript; with JavaScript it does the same without a page reload.
- **It is a demo: nothing is sent or stored.** The page says so above the form. A real version would send an email; storing personal data in a portfolio project is not worth the privacy risk.
- **Errors are text, linked to their field** (`aria-invalid`, `aria-describedby`), collected in a summary that gets focus. The success message gets focus too.
- **The request page stays static.** The course preselection (`?kurs=`) is read in the browser. Content inside a Suspense boundary would stay hidden for visitors without JavaScript, so the page avoids one.
- **`npm run typecheck` runs `next typegen` first**, so typed routes (`PageProps<"/[locale]/kurse/[slug]">`) exist before TypeScript checks them.

## Step 7: System page

- **`/system` shows real components with their states**: ButtonLink, LevelTag, Hold sizes and Field (normal, error, optional), rendered from the same code as the site.
- **New `Field` component** (label, control, error) with a `fieldA11y()` helper for `id`, `aria-invalid` and `aria-describedby`. The request form and `/system` both use it, so a field can only look and behave one way.
- **`/system` sets the English locale in its own layout** (`setRequestLocale` plus `NextIntlClientProvider`). Its components link into the English site, and this keeps the page static.

## Step 8: QA

- **Only the language switch gets messages in the browser** (`NextIntlClientProvider messages={{ languageSwitch }}`). All other client components receive their texts as props from server components.
- **`browserslist` targets browsers from 2023 on.** Fewer polyfills; every target supports the CSS used here (`color-mix`, `:has` is not used, `text-wrap` degrades gracefully).
- **Body font uses `display: "optional"`, headline font `swap`.** A late body font would repaint the largest text block; headlines are short and worth the swap.
- Full results in `docs/qa.md`.

## Step 9: Payload

- **Payload 3 runs inside the same Next.js app** (`src/app/(payload)`: admin at `/admin`, REST API at `/api`). One deployment, one repo.
- **Only opening hours and prices are editable** (two globals in `src/payload/globals`). That is what a gym changes; courses stay in code. Small on purpose.
- **Localized fields** for labels and notes, German and English. With `locale: "all"` Payload returns `{ de, en }`, the same shape as `src/content`, so components did not change.
- **`src/content/queries.ts` decides the source.** With `DATABASE_URL` set it reads Payload, otherwise the files in `src/content`. Local work and the agent's sandbox need no database.
- **Prices appear once.** The FAQ, the hero facts, the first visit steps and the trial course read the trial and single entry price from the same data (`fillPrices`, `coursePrice`), so an edit in the admin changes every mention.
- **Seeding on first start** (`onInit` in `payload.config.ts`): empty globals are filled from `src/content`, German first, then English on the same rows.
- **Edits rebuild the static pages** (`afterChange` hook calls `revalidatePath`). Skipped while seeding, which runs during the build.
- **Schema changes are versioned migrations** in `src/migrations`, applied on start in production (`prodMigrations`).
- **`cacheComponents` is off.** Payload does not support Cache Components yet. Pages are still prerendered with `generateStaticParams` and revalidated on edit, the classic Payload and Next.js setup.
- **Secret:** `PAYLOAD_SECRET` when set, otherwise derived from `DATABASE_URL` (just as secret), so the Vercel and Neon integration needs no extra key.
- **Tested locally against a Postgres-compatible database (PGlite):** migration runs, globals seed in both languages, changing the trial price to 21 € in the API updates the start page and the course page.

## Step 10: Wrap-up

- **The site is indexable now:** `robots.ts`, `sitemap.ts` with both languages as alternates, an Open Graph image per language. `/system`, `/admin` and `/api` stay out of the index.
- **README, website text and plan updated** to the finished state.

## Fix: schedule day tabs on phones

- **Below 40rem the seven day tabs sit in two rows (four and three).** In one row "heute" and the English short names like "Wed" were cut off at 390 px.
- **The QA check now also looks for text that overflows its button,** not only for horizontal scrolling of the page. That check missed this bug.
