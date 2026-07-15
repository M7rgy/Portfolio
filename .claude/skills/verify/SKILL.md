---
name: verify
description: Build, launch, and drive the FocusFrame ADHD screening app end-to-end
---

# Verifying FocusFrame

## Build & launch

```bash
npm install
npm run build
npm run preview -- --port 4173 --strictPort   # serves dist/ (run in background)
```

Dev server alternative: `npm run dev` (port 5173).

## Drive it (Playwright + preinstalled Chromium)

Global playwright lives at `/opt/node22/lib/node_modules/playwright`; launch with
`executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'` (check the
versioned dir under `/opt/pw-browsers`, the bare `chromium/` symlink dir has no binary).

Flows worth driving:
- Welcome: "Start the screening" is disabled until the consent checkbox is checked.
- Assessment: 18 questions, one per screen. Keys `1`–`5` answer; Back preserves answers.
- HIGH scenario: answer all "Very often" → headline "Highly consistent with adult ADHD
  traits", referral module "We strongly recommend a professional evaluation" visible.
- LOW scenario: all "Never" → "Low likelihood…", no referral module, action plan still renders.
- MODERATE scenario: Q1–Q3 "Sometimes", rest "Never" → "Moderate executive-function strain"
  plus soft "Worth a conversation" note.
- Persistence: reload → "View my last results" button on the welcome screen.
- Dark mode: `colorScheme: 'dark'` context; charts re-color via `useThemeColors`.

## Gotchas

- Answer buttons' accessible names include the kbd hint digit ("Never 1") — match with
  regex `/^Never/`, not `exact: true`.
- Recharts entry animation: screenshots right after render show tiny radar polygon /
  short bars. Either wait ~2s or create the context with `reducedMotion: 'reduce'`
  (the app disables chart animation under prefers-reduced-motion).
- Two strings contain "Your results" on the results page — use `{ exact: true }`.
