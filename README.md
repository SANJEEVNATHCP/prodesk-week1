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
