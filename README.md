# Prodesk IT — Week 1: The Corporate Brand

A responsive digital marketing landing page built with semantic HTML5, vanilla CSS (Flexbox and Grid), and vanilla JavaScript.

## Live website
After enabling GitHub Pages, add the published URL here:
**Live URL: https://sanjeevnathcp.github.io/prodesk-week1/**

## Features

### Phase 1 — Base MVP
- Responsive navigation with mobile hamburger menu.
- Hero section with headline, supporting copy, and Get Started CTA.
- About section.
- Three required service cards: SEO, Web Development, and Digital Marketing.
- Footer with copyright and social-link placeholders.
- Standard HTML, CSS and JavaScript only; no Bootstrap, Tailwind, React or UI frameworks.

### Phase 2 — UI/UX enhancements
- Light/dark theme toggle.
- Hover and lift interactions for buttons and service cards.
- Sticky translucent navigation bar.
- Keyboard-operable mobile menu with Escape-to-close behavior.

### Phase 3 and final QA status

The supplied Week 1 prompt requires vanilla HTML, CSS and JavaScript and explicitly prohibits Tailwind, Bootstrap, React and external UI libraries. The sticky navigation uses `backdrop-filter: blur(18px)` for a glass-like translucent effect. Lighthouse CI runs three desktop audits on every push and enforces minimum scores of 100 for Performance and Accessibility, and 90 for Best Practices and SEO. The latest verified run passed all configured thresholds; see the Lighthouse CI workflow and downloadable report artifact in GitHub Actions.

## Accessibility and quality
- Semantic landmarks and heading hierarchy.
- Skip-to-content link, visible focus styles, accessible control names and ARIA state.
- Reduced-motion preference support.
- Responsive layouts for mobile, tablet and desktop.
- Simulated analytics messages in the browser console; no data is transmitted.

## Project structure
```
prodesk-week1/
├── index.html
├── styles.css
├── script.js
├── README.md
└── Prompts.md
```

## Run locally
No build step or dependencies are required. Open `index.html`, or run:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Enable GitHub Pages
1. Open repository Settings → Pages.
2. Under Build and deployment, select Deploy from a branch.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for the deployment to finish.
5. Add the published URL above and verify it on desktop and mobile.

## Before submission
- [ ] Add the official approved contact address when supplied by Prodesk IT.
- [ ] Add official Prodesk IT social profile URLs when supplied.
- [ ] Test mobile navigation, theme toggle, section links and keyboard focus.
- [x] Run Lighthouse CI (three desktop runs); latest scores: Performance 100, Accessibility 100, Best Practices 96, SEO 100.
- [x] Confirmed the supplied prompt requires vanilla CSS/JS and prohibits Tailwind; no framework migration is required.
- [ ] Capture a screenshot of the deployed site.
- [ ] Record the required two-minute demo showing desktop, mobile and code structure.
- [ ] Submit the GitHub repository URL and live URL through the official sprint process.