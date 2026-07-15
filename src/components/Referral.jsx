import { CATEGORY } from '../lib/scoring.js'
import { Card } from './ui.jsx'

/**
 * Professional referral module. Rendered prominently for HIGH results,
 * and as a lighter note for MODERATE results.
 */
export default function Referral({ category }) {
  if (category === CATEGORY.LOW) return null

  if (category === CATEGORY.MODERATE) {
    return (
      <Card>
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="text-xl">💬</span>
          <div>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Worth a conversation
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Your results are below the screener threshold, but if these struggles meaningfully
              affect your work, studies, or relationships, that alone is a good reason to mention
              them to your primary care provider. Screening scores are a starting point — impairment
              is what matters clinically.
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="border-2" >
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="text-2xl">🩺</span>
        <div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            We strongly recommend a professional evaluation
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Your Part A screener responses meet the research threshold associated with adult ADHD.
            A formal evaluation by a qualified clinician is the only way to know for sure — and if
            it is ADHD, it is one of the most treatable conditions in psychiatry. Getting assessed
            is an act of self-respect, not an admission of failure.
          </p>

          <h3 className="mt-4 font-semibold text-[var(--text-primary)]">
            How to find a qualified evaluator
          </h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
            <li>
              <strong>Start with your primary care doctor or GP.</strong> Describe your symptoms
              and ask for a referral to a psychiatrist, clinical psychologist, or
              neuropsychologist who evaluates adult ADHD.
            </li>
            <li>
              <strong>Check credentials.</strong> Look for a licensed psychiatrist (MD/DO) or
              clinical psychologist (PhD/PsyD) with explicit adult-ADHD experience — childhood-only
              specialists may not fit.
            </li>
            <li>
              <strong>Use official directories.</strong> Your national psychiatric association,
              your health insurer's provider directory, or your public health system's mental
              health services are safer starting points than ads.
            </li>
            <li>
              <strong>Consider telehealth</strong> through established, licensed providers if local
              options are scarce — but be wary of services that promise a diagnosis in minutes.
            </li>
            <li>
              <strong>Bring your results.</strong> Print or screenshot this screening — clinicians
              use the same ASRS instrument, and your answers give the conversation a running start.
            </li>
          </ol>

          <p className="mt-4 rounded-lg border border-[var(--border)] p-3 text-xs text-[var(--text-muted)]">
            A high screening score can also reflect anxiety, depression, sleep disorders, thyroid
            issues, or plain chronic overload — all the more reason to see a professional rather
            than self-diagnose. The strategies in your plan below are safe and useful regardless of
            the cause.
          </p>
        </div>
      </div>
    </Card>
  )
}
