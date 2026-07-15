import { useEffect, useRef, useState } from 'react'
import { QUESTIONS, SCALE } from '../data/questions.js'

/**
 * Distraction-free assessment: one question per screen, large targets,
 * keyboard shortcuts (1-5), progress always visible, free back-navigation.
 */
export default function Assessment({ onComplete, onCancel }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const headingRef = useRef(null)

  const question = QUESTIONS[index]
  const progressPct = Math.round((index / QUESTIONS.length) * 100)

  const select = (value) => {
    const next = { ...answers, [question.id]: value }
    setAnswers(next)
    if (index + 1 < QUESTIONS.length) {
      setIndex(index + 1)
    } else {
      onComplete(next)
    }
  }

  useEffect(() => {
    headingRef.current?.focus()
  }, [index])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      const n = Number(e.key)
      if (n >= 1 && n <= 5) select(n - 1)
      if (e.key === 'Backspace' && index > 0) {
        e.preventDefault()
        setIndex(index - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center gap-6">
      <div>
        <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
          <span>
            Question {index + 1} of {QUESTIONS.length}
            <span className="ml-2 text-[var(--text-muted)]">· Part {question.part}</span>
          </span>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-2 py-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            Exit
          </button>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Screening progress"
          className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--grid)]"
        >
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-xl font-medium leading-relaxed text-[var(--text-primary)] outline-none sm:text-2xl"
      >
        {question.text}
      </h2>

      <div className="flex flex-col gap-3" role="group" aria-label="Answer options">
        {SCALE.map((option, i) => {
          const selected = answers[question.id] === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => select(option.value)}
              aria-pressed={selected}
              className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left text-base transition-colors ${
                selected
                  ? 'border-[var(--accent)] bg-[var(--surface-1)] font-semibold text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              <span>{option.label}</span>
              <kbd className="rounded-md border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--text-muted)]">
                {i + 1}
              </kbd>
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={() => setIndex(Math.max(0, index - 1))}
          disabled={index === 0}
          className="rounded-lg px-3 py-2 text-[var(--text-secondary)] disabled:opacity-40"
        >
          ← Back
        </button>
        <span className="text-[var(--text-muted)]">
          Thinking of the past 6 months · keys 1–5 answer
        </span>
      </div>
    </div>
  )
}
