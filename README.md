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
- `src/App.jsx` — page composition
- `src/components/Header.jsx` — brand header and responsive, keyboard-operable navigation; Escape closes the mobile menu
- `src/components/Hero.jsx` — headline, CTA and supplied WebP hero illustration
- `src/components/Services.jsx` — three service benefit cards with supplied SVG icons
- `src/components/ProcessSteps.jsx` — three-step process
- `src/components/RegistrationForm.jsx` — controlled local-only interest form
- `src/components/Footer.jsx` — footer and local Privacy/Contact information panels
- `src/styles/global.css` — small global reset, typography and visible focus treatment
- Each component has a corresponding CSS Module.
- `public/assets/` — supplied SVG logo/icons and WebP hero image

## Registration behavior
The form trims the name and requires at least two characters, validates a basic email syntax (not deliverability), restricts the program to the three supplied choices, and requires explicit consent. Field errors are associated with controls; the first invalid control receives focus. On success, an accessible status confirmation appears and the controlled field state is reset. No network request, mailing-list subscription, or browser persistence is used; submitted personal details are not transmitted or stored by this frontend.

## Responsive breakpoints
Mobile-first CSS with a narrow mobile layout through 700px, an intermediate tablet/small-desktop layout from 701px to 1100px, and a wide layout above 1100px. The required reference/test widths are 320, 390, 768, 1024 and 1440px. Layouts are fluid between these widths.

## Accessibility
Semantic header/nav/main/section/footer landmarks, heading hierarchy, descriptive hero alt text, decorative service icons hidden from assistive technology, explicit form labels, linked field errors, visible `:focus-visible` outline, and keyboard-operable mobile navigation.

## Test status
See `ACCEPTANCE_TEST_LOG.csv`. Only build and browser/device results actually executed should be marked PASS. Environments not available to the tester must be marked `NOT_TESTED`; do not infer browser compatibility from a successful Vite build.
