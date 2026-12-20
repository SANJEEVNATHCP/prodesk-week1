# AI Prompt Log — Prodesk IT Week 1

This file records AI assistance used to create the initial implementation. Review and understand all generated code before submission.

## Prompt 1 — Interpret the sprint brief
"Use the supplied Prodesk IT Week 1 Sprint 1 brief as the source of requirements. Extract the mandatory landing-page sections, technical constraints, optional enhancements, accessibility expectations and submission requirements. Do not invent company contact details."

## Prompt 2 — Build the landing page
"Create a polished, responsive Prodesk IT digital marketing landing page using semantic HTML5, vanilla CSS and vanilla JavaScript only. Use a clean monochromatic corporate design system, consistent spacing, a responsive navbar, hero section, About section, three service cards for SEO, Web Development and Digital Marketing, contact CTA and footer. Do not use React, Bootstrap, Tailwind or external UI libraries."

## Prompt 3 — Add Phase 2 interactions
"Add a mobile hamburger navigation, accessible light/dark theme toggle by toggling a class on the body, sticky translucent navigation, CTA hover states, service-card lift effects, keyboard support and reduced-motion handling. Use ARIA labels and accurate expanded/pressed states."

## Prompt 4 — Review accessibility and submission readiness
"Review the project against the supplied sprint brief. Check semantic structure, keyboard navigation, accessible names, focus indicators, responsive behavior, reduced motion and simulated analytics console messages. Do not claim Lighthouse scores without running Lighthouse."

## Prompt 5 — Audit against the active Sprint 1 assignment
"Based on the active assignment page, Sprint 1: The Corporate Brand, compare the current repository against the three phases, technical constraints, QA, deployment, and submission requirements. Identify gaps without submitting the assignment."

## Prompt 6 — Fix navigation and content gaps
"Fix the broken Back to top/Home anchor, align navbar links with Home, About, Services, and Contact, remove the misleading Watch Demo link, add a real Features section, make the contact call to action use the supplied Prodesk email, and add footer social media icons without inventing official social profile URLs."

## Prompt 7 — Migrate styling to Tailwind CSS for Phase 3
"Migrate the styling architecture to Tailwind CSS for Phase 3 while preserving the existing design, responsive behavior, dark/light theme, glassmorphism sticky navbar, accessibility states, and Lighthouse performance. Use Tailwind utility classes in the HTML, a Tailwind entry stylesheet, and a compiled production stylesheet for GitHub Pages and Netlify."

## Prompt 8 — Test and capture submission evidence
"Test the live/local site on desktop and mobile: section links, theme toggle, hamburger menu, Escape key, keyboard focus, Back to top, horizontal overflow, and console errors. Capture a genuine screenshot of the site for the README and report any defects before submission. Do not submit the assignment."

## Human review required
Before submission, verify all behavior, replace generic social profile links only with approved official Prodesk IT URLs, verify the latest Lighthouse CI run after the final push, and record the required two-minute demo video showing desktop, mobile resizing, and code structure.

---

# AI Prompt Log — Sprint 02: CASH-FLOW

## Prompt 1 — Plan the finance dashboard
"Build a personal salary and expense tracker called CASH-FLOW using only HTML5, CSS3 and Vanilla JavaScript. Keep it in a separate cash-flow folder and do not modify the existing Sprint 01 files."

## Prompt 2 — Implement core salary and expense workflows
"Create salary and expense forms with validation, dynamic expense rendering, delete actions, and live total/remaining balance calculations. Support negative remaining balances when expenses exceed salary."

## Prompt 3 — Add persistence and visualization
"Persist salary and the expenses array in LocalStorage using JSON serialization. Restore them on page load. Add a Chart.js pie chart and handle zero/negative remaining balances safely without sending negative values to the chart."

## Prompt 4 — Add report export and currency conversion
"Use jsPDF from a CDN to export the salary summary and complete expense list. Use the Frankfurter API for currency conversion, with loading and error states and no hardcoded rates."

## Prompt 5 — Add low-balance alert and responsive UI
"Show a low-balance banner when remaining balance falls below 10% of salary. Trigger an alert only when entering that state, not on every render. Build a responsive finance dashboard with accessible labels and keyboard-friendly controls."

## Features generated in Sprint 02
- Monthly salary input and validation.
- Expense creation, safe text rendering, deletion, and dynamic list.
- Total expense and remaining balance calculations.
- LocalStorage save/restore.
- Chart.js pie visualization with safe handling for negative balances.
- jsPDF monthly report export.
- Frankfurter currency conversion.
- Low-balance banner and transition-only alert.
- Responsive layout and accessible form labels.

## Manual changes / review notes
- Sprint 02 was placed in `cash-flow/`; root Sprint 01 files were not overwritten.
- The application uses plain HTML, CSS, and JavaScript; Chart.js and jsPDF are loaded as CDN libraries as requested.
- User-entered expense names are rendered with `textContent`, not interpolated into `innerHTML`.
- Currency conversion uses the Frankfurter endpoint and does not embed exchange rates.
- The PDF report uses the current browser date and the full in-memory expense list.

## Testing and verification notes
- Repository file creation completed.
- Browser-based functional, responsive, CDN, PDF, and API tests have not yet been run in this environment.
- Follow the Sprint 02 testing checklist in README.md and update this section only after performing those tests.
