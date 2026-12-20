# Prodesk IT — Week 1: The Corporate Brand

A responsive digital marketing landing page built with semantic HTML5, Tailwind CSS, and vanilla JavaScript.

![Screenshot of the Prodesk IT Week 1 landing page](screenshot.svg)

## Live website

**Live URL: https://sanjeevnathcp.github.io/prodesk-week1/**

The repository also includes `netlify.toml`, so the same project can be deployed to Netlify with `npm run build` as the build command and the repository root as the publish directory.

## Features

### Phase 1 — Base MVP
- Fully responsive layout for mobile, tablet, and desktop.
- Navbar with logo on the left and Home, About, Services, and Contact links on the right.
- Mobile hamburger menu with accessible expanded/collapsed states.
- Hero section with headline, supporting copy, and Get Started call to action.
- Three service cards: SEO, Web Development, and Digital Marketing, arranged with CSS Grid.
- About, Features, and Contact sections.
- Footer with copyright text, social media icons, and Back to top link.

### Phase 2 — UI/UX enhancements
- Light/dark theme toggle in the navbar using vanilla JavaScript to toggle a class on the `<body>` element.
- Hover states for call-to-action buttons.
- Lift effect on service and feature cards.
- Sticky navigation bar.

### Phase 3 — Stretch goals and optimization
- Styling architecture migrated to **Tailwind CSS v4**.
  - Tailwind utility classes are used in `index.html`.
  - `src/input.css` is the Tailwind entry point and defines the theme, dark-mode variant, and component layer.
  - `src/components.css` contains the component styles imported into Tailwind's component layer.
  - `styles.css` is the compiled, minified stylesheet used by the deployed site.
- Glassmorphism sticky navbar using `backdrop-filter: blur(18px)`.
- Lighthouse CI runs desktop audits on every push and enforces minimum scores of 100 for Performance and Accessibility, and 90 for Best Practices and SEO.
- Latest verified Lighthouse scores before the Tailwind migration: Performance 100, Accessibility 100, Best Practices 96, SEO 100. Re-check the Lighthouse CI workflow after the latest push for the current run.

## Accessibility and quality
- Semantic landmarks and heading hierarchy.
- Skip-to-content link, visible focus styles, accessible control names, and ARIA state.
- Keyboard-operable mobile menu with Escape-to-close behavior.
- Reduced-motion preference support.
- Responsive layouts with no horizontal overflow at mobile width.
- Simulated analytics messages in the browser console; no data is transmitted.

## Project structure

```text
prodesk-week1/
├── index.html
├── styles.css              # compiled Tailwind output
├── script.js
├── screenshot.svg          # deployed-site screenshot for this README
├── favicon.svg
├── package.json
├── package-lock.json
├── netlify.toml
├── README.md
├── Prompts.md
└── src/
    ├── input.css           # Tailwind entry point
    └── components.css      # component layer imported by Tailwind
```

## Run locally

Install dependencies and build the Tailwind stylesheet:

```bash
npm install
npm run build
python -m http.server 8000
```

Then visit http://localhost:8000.

For active CSS development:

```bash
npm run dev
```

## Deployment

### GitHub Pages
The committed `styles.css` is already compiled, so GitHub Pages can deploy from the `main` branch root without a build step.

### Netlify
Use these settings:

- Build command: `npm run build`
- Publish directory: `.`

## Before submission

- [x] Push code to a public GitHub repository.
- [x] Add the functional Live URL to this README.
- [x] Add a screenshot of the deployed site to this README.
- [x] Include `Prompts.md` logging AI prompts used during development.
- [x] Test mobile navigation, theme toggle, section links, Back to top, and keyboard focus.
- [x] Run Lighthouse CI; verify the latest workflow run after the final push.
- [ ] Replace generic social profile links with official Prodesk IT social profile URLs when supplied.
- [ ] Record the required two-minute demo showing desktop, mobile resizing, and code structure.
- [ ] Submit the GitHub repository URL and Live URL through the official sprint process.


---

# Sprint 02 — CASH-FLOW Salary & Expense Tracker

A standalone personal-finance dashboard built inside `cash-flow/`. Sprint 01 remains at the repository root and its files are not replaced by Sprint 02.

## Sprint 02 technology stack

- HTML5, CSS3, and Vanilla JavaScript (no frontend framework)
- Browser LocalStorage for salary and expense persistence
- Chart.js (CDN) for the expense/remaining-balance pie chart
- jsPDF (CDN) for downloadable monthly reports
- Frankfurter API for live currency conversion (no API key)

## Sprint 02 features

- Set and update a non-negative monthly salary.
- Add and delete named expenses with input validation.
- Automatically calculate salary, total expenses, and remaining balance (including negative balances).
- Persist data across refreshes with LocalStorage.
- Safely render user-entered expense names with DOM text nodes.
- Update the pie chart without passing negative values to Chart.js.
- Export a PDF report with the salary summary and full expense list.
- Convert between currencies supported by Frankfurter, with loading and error states.
- Show a low-balance banner and a one-time alert when the balance first drops below 10%.
- Responsive desktop, tablet, and mobile layouts.

## Sprint 02 folder structure

```text
prodesk-week1/
├── index.html                 # Sprint 01 — unchanged by Sprint 02
├── styles.css                 # Sprint 01
├── script.js                  # Sprint 01
├── Prompts.md
├── README.md
└── cash-flow/
    ├── index.html
    ├── styles.css
    └── script.js
```

## Run Sprint 02 locally

From the repository root, start a static server:

```bash
python -m http.server 8000
```

Open **http://localhost:8000/cash-flow/**. You can also open `cash-flow/index.html` directly, but using a local server is recommended for consistent browser behavior.

## Sprint 02 testing checklist

- [ ] Save a valid salary; verify empty and negative inputs are rejected.
- [ ] Add expenses; verify empty names, empty amounts, zero and negative amounts are rejected.
- [ ] Add multiple expenses and delete one; verify all totals and the chart update.
- [ ] Refresh; verify salary and expenses are restored from LocalStorage.
- [ ] Set expenses above salary; verify the negative balance is shown and the chart remains valid.
- [ ] Export a PDF and inspect the salary, balance, and complete expense list.
- [ ] Convert supported currency pairs while online; test unavailable/network error handling.
- [ ] Cross the 10% remaining threshold; verify the banner and transition-only alert.
- [ ] Check responsive behavior at desktop, tablet, and mobile widths.

**Verification status:** The Sprint 02 JavaScript passed a syntax parse check, and all 27 JavaScript ID selectors were checked against the HTML (no missing IDs). The application has not yet been run in a real browser here, so interactive workflows, responsive behavior, browser console output, external CDNs, PDF generation, LocalStorage behavior, and live Frankfurter requests remain to be manually verified. The checklist above is a test plan, not a claim that those browser tests have passed.

## Deploy Sprint 02 on Netlify

Create a **separate Netlify site** connected to this same GitHub repository so Sprint 01 deployment remains independent. Because the repository root has its own Sprint 01 Netlify configuration, set the Sprint 02 site's **Configuration file path** to `cash-flow/netlify.toml`.

- Configuration file path: `cash-flow/netlify.toml`
- Base directory: `cash-flow` (also declared in that config)
- Build command: leave blank (static HTML/CSS/JS; no build step)
- Publish directory: `.`

Deploy. Netlify should publish the contents of `cash-flow/` as the site root. Do not change the existing Sprint 01 site's settings.
