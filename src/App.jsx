import { useEffect, useState } from 'react'
import Welcome from './components/Welcome.jsx'
import Assessment from './components/Assessment.jsx'
import Results from './components/Results.jsx'
import { scoreAssessment } from './lib/scoring.js'

const STORAGE_KEY = 'focusframe:lastResult'

function loadSavedResult() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function App() {
  const [view, setView] = useState('welcome') // welcome | assessment | results
  const [result, setResult] = useState(loadSavedResult)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  const handleComplete = (answers) => {
    const scored = scoreAssessment(answers)
    setResult(scored)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scored))
    } catch {
      // Private-mode/storage-full: results still render, just aren't persisted.
    }
    setView('results')
  }

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6">
      {view === 'welcome' && (
        <Welcome
          onStart={() => setView('assessment')}
          hasSavedResult={Boolean(result)}
          onViewSaved={() => setView('results')}
        />
      )}
      {view === 'assessment' && (
        <Assessment onComplete={handleComplete} onCancel={() => setView('welcome')} />
      )}
      {view === 'results' && result && (
        <Results result={result} onRetake={() => setView('assessment')} />
      )}

      <footer className="mx-auto mt-10 max-w-4xl border-t border-[var(--border)] pt-4 pb-6 text-center text-xs text-[var(--text-muted)]">
        FocusFrame is an educational self-screening tool based on the public ASRS v1.1 criteria.
        It does not provide medical advice, diagnosis, or treatment. All data stays in your
        browser.
      </footer>
    </div>
  )
}
