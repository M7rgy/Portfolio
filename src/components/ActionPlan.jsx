import { buildActionPlan } from '../data/strategies.js'
import { Card, SectionTitle } from './ui.jsx'

export default function ActionPlan({ facets }) {
  const plan = buildActionPlan(facets)

  return (
    <Card>
      <SectionTitle sub="Non-medical habits and environment changes, targeted at the areas where you reported the most friction. Pick ONE strategy to start — stacking too many at once is the classic failure mode.">
        Your personalized management plan
      </SectionTitle>

      <div className="space-y-8">
        {plan.focusAreas.map(({ facet, strategies }, areaIdx) => (
          <div key={facet.key}>
            <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-white">
                {areaIdx + 1}
              </span>
              {facet.label}
              <span className="text-sm font-normal text-[var(--text-muted)]">
                {facet.pct}% reported load
              </span>
            </h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {strategies.map((s) => (
                <article
                  key={s.title}
                  className="rounded-xl border border-[var(--border)] p-4"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    {s.tag}
                  </p>
                  <h4 className="mt-1 font-semibold text-[var(--text-primary)]">{s.title}</h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{s.description}</p>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
                    {s.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div>
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            Keystone habits (for everyone)
          </h3>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {plan.keystones.map((k) => (
              <li key={k.title} className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-medium text-[var(--text-primary)]">{k.title}</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{k.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4 text-sm text-[var(--text-secondary)]">
          <p className="font-medium text-[var(--text-primary)]">How to use this plan</p>
          <p className="mt-1">
            Week 1: pick one strategy from area 1 and run it daily. Week 2: keep it, add one
            strategy from area 2. Week 3+: review what stuck, drop what didn't without guilt, and
            iterate. Progress with ADHD-style brains comes from systems that survive bad days, not
            from motivation.
          </p>
        </div>
      </div>
    </Card>
  )
}
