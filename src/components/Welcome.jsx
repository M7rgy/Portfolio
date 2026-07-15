import { useState } from 'react'
import { Card, DisclaimerBanner } from './ui.jsx'

export default function Welcome({ onStart, hasSavedResult, onViewSaved }) {
  const [acknowledged, setAcknowledged] = useState(false)

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="mt-4 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--text-muted)]">
          FocusFrame
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          ADHD self-screening &amp; executive function toolkit
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[var(--text-secondary)]">
          An 18-question check-in based on the Adult ADHD Self-Report Scale (ASRS v1.1), followed
          by a visual breakdown of your patterns and a personalized, non-medical action plan.
        </p>
      </header>

      <Card>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Before you begin</h2>
        <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
          <li className="flex gap-2">
            <span aria-hidden="true">⏱️</span>
            Takes about 5 minutes. One question at a time, no time pressure, you can go back.
          </li>
          <li className="flex gap-2">
            <span aria-hidden="true">🗓️</span>
            Answer for how you have felt and behaved over the <strong>past 6 months</strong>.
          </li>
          <li className="flex gap-2">
            <span aria-hidden="true">🔒</span>
            Everything stays in your browser. Nothing is uploaded, tracked, or shared.
          </li>
          <li className="flex gap-2">
            <span aria-hidden="true">🧭</span>
            Results categorize trait patterns (low / moderate / high). They are a compass, not a
            verdict.
          </li>
        </ul>

        <div className="mt-5">
          <DisclaimerBanner />
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-[var(--text-primary)]">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(e) => setAcknowledged(e.target.checked)}
            className="mt-0.5 h-5 w-5 accent-[var(--accent)]"
          />
          I understand this is an educational self-screening tool and not a medical diagnosis.
        </label>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={!acknowledged}
            onClick={onStart}
            className="rounded-xl bg-[var(--accent)] px-6 py-3 font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            Start the screening
          </button>
          {hasSavedResult && (
            <button
              type="button"
              onClick={onViewSaved}
              className="rounded-xl border border-[var(--border)] px-6 py-3 font-medium text-[var(--text-primary)]"
            >
              View my last results
            </button>
          )}
        </div>
      </Card>

      <p className="text-center text-xs text-[var(--text-muted)]">
        If you are in crisis or having thoughts of self-harm, skip this screening and contact your
        local emergency number or a crisis line right away.
      </p>
    </div>
  )
}
