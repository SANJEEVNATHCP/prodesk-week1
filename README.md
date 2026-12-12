# Prodesk IT — Week 1: The Corporate Brand

A responsive digital marketing landing page built with semantic HTML5, vanilla CSS (Flexbox and Grid), and vanilla JavaScript.

## Live website
After enabling GitHub Pages, add the published URL here:
**Live URL: TODO — add after deployment.**

## Features

### Phase 1 — Base MVP
- Responsive navigation with mobile hamburger menu.
- Hero section with headline, supporting copy, and Get Started CTA.
- About section.
- Three service cards: SEO, Web Development, and Digital Marketing.
- Footer with copyright and social-link placeholders.
- Standard HTML, CSS and JavaScript only; no Bootstrap, Tailwind, React or UI frameworks.

### Phase 2 — UI/UX enhancements
- Light/dark theme toggle.
- Hover and lift interactions for buttons and service cards.
- Sticky translucent navigation bar.
- Keyboard-operable mobile menu with Escape-to-close behavior.

### Accessibility and quality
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
- [ ] Replace sample `hello@example.com` with an official approved contact address.
- [ ] Replace social placeholders with official Prodesk IT profile URLs.
- [ ] Test mobile navigation, theme toggle, section links and keyboard focus.
- [ ] Run Lighthouse in Chrome DevTools and record actual scores; do not claim unmeasured results.
- [ ] Capture a screenshot of the deployed site.
- [ ] Record the required two-minute demo showing desktop, mobile and code structure.
- [ ] Submit the GitHub repository URL and live URL through the official sprint process.