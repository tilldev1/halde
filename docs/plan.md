# Plan

Status 8 Dec 2026: steps 0 to 10 are built and merged. Open: the Neon database on Vercel and the first admin user (both need Till, see step 9).

Small steps. Each step is one branch, one pull request and one preview URL.
Till reviews and merges. The agent builds and tests.

| Step | What | Till | Agent |
|---|---|---|---|
| 0 | Setup | Creates the public GitHub repo `halde`, logs into Vercel with GitHub, approves `docs/content.md` | Scaffolds Next.js, adds rules, README, check script, first deploy |
| 1 | Tokens and base | Reviews colors, type and spacing on `/system` | `tokens.css`, fonts, base styles, `/system` skeleton |
| 2 | Frame | Checks header, menu, language switch, footer, keyboard | Layout, i18n routing `/de` `/en`, skip link, footer with fiction note |
| 3 | Start page | Reviews copy and order of sections, mobile first | Hero, first visit in three steps, opening hours, getting there, FAQ |
| 4 | Course schedule | Tests with keyboard and phone | Week view, day switch, filter "beginners only", list without JS |
| 5 | Price finder | Tests all answer paths | Three questions, result with price and next step, table without JS |
| 6 | Course pages and request | Reviews one course page in both languages | Course page template, trial session form (demo, nothing is sent) |
| 7 | System page | Checks that it matches the site | Tokens, type scale, holds, buttons, form fields, all states |
| 8 | QA | Reads the report, picks fixes | axe, Lighthouse, 5 widths, reduced motion, no-JS, report with fixes |
| 9 | Payload | Creates the Neon database via Vercel, edits a course in the admin | Payload in the same app, collections Courses, Prices, Requests, global Opening hours, localized fields, seed script |
| 10 | Wrap-up | Final review, records the walkthrough | README with screenshots, `docs/decisions.md` cleaned up, German text for gooddesignco.de |

## Review checklist for every step

- Open the preview URL on the phone first, then desktop.
- Tab through the page. Can you see where you are? Can you reach everything?
- Turn on reduced motion. Is anything missing?
- Read the copy out loud. Any filler, any dash, any headline that needs the text below it?
- Open the PR "Files changed". Do the component names say what they are?
