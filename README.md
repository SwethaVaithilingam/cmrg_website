# Adolescent Mental Health Helpline Project — Website

A React + Vite informational website for a CMRG / government-funded
adolescent mental-health research project.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What to replace before launch

All bracketed placeholders (`[University Logo]`, `[Principal Investigator
Name]`, `[Approved Mental Health Helpline Number]`, etc.) are intentional —
swap them for the real, approved content:

- Logos: `src/components/Navbar.jsx` (`.logo-placeholder` blocks)
- Institutional / funding details: `src/pages/About.jsx`, `src/pages/Home.jsx`
- Contact details and map: `src/pages/Contact.jsx`
- Helpline / counsellor contact: `src/components/DisclaimerBox.jsx`
- Footer institution info: `src/components/Footer.jsx`
- Contact form currently has no backend — wire up `handleSubmit` in
  `src/pages/Contact.jsx` to your form endpoint or API when ready.

## Structure

```
src/
  components/   Navbar, Footer, Hero, cards, disclaimer, shared styles
  pages/        Home, About, Assessments, HowItWorks, Services, Contact
  index.css     design tokens (colors, type, spacing) + base styles
```

## Notes

- Colour palette, typography, and content follow the brief: purple/white,
  institutional tone, no gradients/glassmorphism, minimal animation.
- Risk levels are communicated with both an icon and a text label (not
  colour alone) for accessibility.
- No real government logos, names, helpline numbers, or clinical claims are
  invented anywhere in the codebase.
