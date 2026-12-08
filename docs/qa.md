# QA report (step 8)

Checked on a production build in the agent's sandbox. Lighthouse 12, mobile preset (simulated slow 4G, 4x CPU slowdown).

## Lighthouse

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/de` | 91 to 96 | 100 | 100 | 58* | 1.6 to 3.2 s | 0 | 170 to 200 ms |
| `/en` | 92 to 96 | 100 | 100 | 58* | 2.5 to 3.2 s | 0 | 110 to 140 ms |
| `/de/kurse/erste-wand` | 98 | 100 | 100 | 58* | 2.2 s | 0 | 110 to 120 ms |
| `/de/probestunde` | 96 | 100 | 100 | 54* | 2.1 s | 0 | 200 ms |

Ranges are two runs each; the sandbox CPU varies.
\* SEO is low on purpose: the site is `noindex` until step 10, and canonical URLs point to the production host.

## Fixed in this step

| Finding | Fix |
|---|---|
| Every page sent all UI texts of the site to the browser (about 6 kB) | `NextIntlClientProvider` gets only the `languageSwitch` namespace. Other client components receive their texts as props. |
| Polyfills for old browsers | `browserslist` set to browsers from 2023 on (Chrome and Edge 111, Firefox 111, Safari 16.4). |
| LCP waited for the body font to swap in | Atkinson Hyperlegible Next uses `display: "optional"`. If the font is late, the fallback stays; no late repaint. |
| At 320 px the closed mobile menu still took layout space and widened the page by 19 px | Closed menu panel is `display: none`; the button in the panel may wrap. |

## Passed

- axe: 0 violations on all 7 page types at 390 and 1024 px (`/de`, `/en`, course pages, request form in both languages, `/system`).
- No horizontal scrolling on all 7 page types at 320, 390, 768, 1024 and 1440 px.
- Keyboard: 40 Tab presses per page with reduced motion on. Every focused element shows the focus ring.
- Without JavaScript: schedule shows the full week, price table is complete, menu and FAQ open, request form validates and confirms.
- CLS 0 on every page.

## Not checked here

- Lighthouse against the Vercel production URL. The sandbox has no network route to it. To check: run PageSpeed Insights on the live URL.
- Screen reader walkthrough with VoiceOver or NVDA. Structure and names are covered by axe and the tab test; a manual pass is still worth doing.
