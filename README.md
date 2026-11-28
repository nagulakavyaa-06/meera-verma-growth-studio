# Meera Verma Growth Studio — React Landing Page

Responsive single-page marketing site built with React 18 and Vite 5. The page follows the supplied desktop (1440px) and mobile (390px) design references and brand guide.

## Requirements
- Node.js 18 or newer
- npm 9 or newer

## Setup
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`. Do not commit `node_modules/` or `dist/`.

## Dependencies
- Runtime: `react`, `react-dom`
- Development/build: `vite`

## Component structure
All source files and assets are located in the repository root.

- `main.jsx` — React application entry point
- `App.jsx` — page composition
- `Header.jsx` — brand header and responsive navigation
- `Hero.jsx` — headline, CTA and WebP hero illustration
- `Services.jsx` — three service benefit cards with SVG icons
- `ProcessSteps.jsx` — three-step process
- `RegistrationForm.jsx` — controlled local-only interest form
- `Footer.jsx` — footer and information panels
- `global.css` — global reset, typography and focus styles
- `*.module.css` — component-specific CSS Modules
- `logo.svg`, `icon_*.svg`, `hero_illustration.webp` — visual assets
## Registration behavior
The form trims the name and requires at least two characters, validates a basic email syntax (not deliverability), restricts the program to the three supplied choices, and requires explicit consent. Field errors are associated with controls; the first invalid control receives focus. On success, an accessible status confirmation appears and the controlled field state is reset. No network request, mailing-list subscription, or browser persistence is used; submitted personal details are not transmitted or stored by this frontend.

## Responsive breakpoints
Mobile-first CSS with a narrow mobile layout through 700px, an intermediate tablet/small-desktop layout from 701px to 1100px, and a wide layout above 1100px. The required reference/test widths are 320, 390, 768, 1024 and 1440px. Layouts are fluid between these widths.

## Accessibility
Semantic header/nav/main/section/footer landmarks, heading hierarchy, descriptive hero alt text, decorative service icons hidden from assistive technology, explicit form labels, linked field errors, visible `:focus-visible` outline, and keyboard-operable mobile navigation.

## Test status
See `ACCEPTANCE_TEST_LOG.csv`. Only build and browser/device results actually executed should be marked PASS. Environments not available to the tester must be marked `NOT_TESTED`; do not infer browser compatibility from a successful Vite build.
