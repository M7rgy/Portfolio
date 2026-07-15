# FocusFrame — ADHD Self-Screening & Executive Function Toolkit

An educational web app for adult ADHD **self-screening** and non-medical executive
function management.

> ⚠️ **Disclaimer:** FocusFrame is for educational and self-screening purposes only.
> It is **not** a medical diagnosis and cannot replace evaluation by a qualified
> clinician. If your results (or your daily struggles) concern you, please talk to a
> healthcare professional.

## What it does

- **Assessment** — an 18-question, distraction-free questionnaire adapted from the
  publicly available Adult ADHD Self-Report Scale (ASRS v1.1): one question per
  screen, large targets, keyboard shortcuts (`1`–`5`), free back-navigation, and a
  required consent/disclaimer step.
- **Analysis & dashboard** — scores the validated Part A screener rule (items 1–3
  positive at "Sometimes+", items 4–6 at "Often+"; 4+ positives ⇒ highly consistent
  with adult ADHD) and categorizes overall trait likelihood as **Low / Moderate / High**.
- **Visual reports** — a Recharts radar of six executive-function facets (focus,
  organization, memory & follow-through, task initiation, restlessness, impulsivity)
  plus a per-question bar breakdown colored by domain (inattention vs.
  hyperactivity/impulsivity), with an accessible table fallback.
- **Action plan generator** — builds a personalized, purely non-medical management
  plan from the user's heaviest facets: Pomodoro sprints, habit stacking,
  implementation intentions, environmental design, body doubling, dopamine-friendly
  task design, and more.
- **Professional referral trigger** — High results render a prominent module that
  strongly recommends professional evaluation and explains how to find a certified
  psychiatrist or diagnostician (GP referral, credential checks, official
  directories, telehealth caveats).

Privacy: all answers and results stay in the browser (`localStorage`). Nothing is
uploaded anywhere.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default `http://localhost:5173`).

Production build & preview:

```bash
npm run build
npm run preview
```

## Stack

- [React 18](https://react.dev) + [Vite 6](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Recharts](https://recharts.org) for the radar and bar visualizations
- No backend — fully client-side, data never leaves the device

## Accessibility notes

- Light & dark themes (follows system preference), validated chart palette
  (colorblind-safe, ≥3:1 contrast on both surfaces)
- Keyboard-first assessment flow, visible focus rings, ARIA progress/labels
- `prefers-reduced-motion` disables transitions and chart entry animations
- All chart data is also available as a plain table
