import { CATEGORY, CATEGORY_META } from '../lib/scoring.js'
import { Card, DisclaimerBanner, SectionTitle, StatTile } from './ui.jsx'
import { FacetRadar, QuestionBars, DataTable } from './Charts.jsx'
import ActionPlan from './ActionPlan.jsx'
import Referral from './Referral.jsx'

const STATUS_COLOR = {
  [CATEGORY.LOW]: 'var(--status-good)',
  [CATEGORY.MODERATE]: 'var(--status-warning)',
  [CATEGORY.HIGH]: 'var(--status-critical)',
}

export default function Results({ result, onRetake }) {
  const meta = CATEGORY_META[result.category]
  const inattentionPct = Math.round(
    (result.domainScores.inattention / result.domainMax.inattention) * 100,
  )
  const hyperactivityPct = Math.round(
    (result.domainScores.hyperactivity / result.domainMax.hyperactivity) * 100,
  )

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <header className="mt-2">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--text-muted)]">
          Your results
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          {meta.headline}
        </h1>
        <p className="mt-2 max-w-2xl text-[var(--text-secondary)]">{meta.summary}</p>
      </header>

      <DisclaimerBanner compact />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="Trait likelihood"
          value={meta.label}
          accent={STATUS_COLOR[result.category]}
          detail="Low · Moderate · High scale"
        />
        <StatTile
          label="Part A screener"
          value={`${result.partAPositives} / ${result.partATotal}`}
          detail="4+ positive suggests evaluation"
        />
        <StatTile
          label="Inattention load"
          value={`${inattentionPct}%`}
          detail={`${result.domainScores.inattention} of ${result.domainMax.inattention} points`}
        />
        <StatTile
          label="Hyperactivity / impulsivity"
          value={`${hyperactivityPct}%`}
          detail={`${result.domainScores.hyperactivity} of ${result.domainMax.hyperactivity} points`}
        />
      </div>

      <Referral category={result.category} />

      <Card>
        <SectionTitle sub="How your reported load distributes across six executive-function areas — the shape matters more than the size. Spikes show where to aim your first strategies.">
          Your executive function profile
        </SectionTitle>
        <FacetRadar facets={result.facets} />
      </Card>

      <Card>
        <SectionTitle sub="Every answer, colored by symptom domain. Hover a bar for the full question.">
          Question-by-question breakdown
        </SectionTitle>
        <QuestionBars answers={result.answers} />
        <DataTable answers={result.answers} />
      </Card>

      <ActionPlan facets={result.facets} />

      <div className="no-print mb-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onRetake}
          className="rounded-xl bg-[var(--accent)] px-5 py-2.5 font-medium text-white"
        >
          Retake screening
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-xl border border-[var(--border)] px-5 py-2.5 font-medium text-[var(--text-primary)]"
        >
          Print / save as PDF
        </button>
      </div>
    </div>
  )
}
