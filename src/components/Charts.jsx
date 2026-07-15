import {
  Bar,
  BarChart,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { QUESTIONS, SCALE, DOMAINS } from '../data/questions.js'
import { useThemeColors, useChartAnimation } from '../lib/useThemeColors.js'

function TooltipShell({ children }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-1)] px-3 py-2 text-sm shadow-sm">
      {children}
    </div>
  )
}

/** Radar of the six executive-function facets, normalized 0-100. */
export function FacetRadar({ facets }) {
  const colors = useThemeColors()
  const animate = useChartAnimation()
  const data = facets.map((f) => ({ facet: f.label, score: f.pct }))

  return (
    <div className="h-80 w-full" role="img" aria-label="Radar chart of executive function facet scores">
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="70%">
          <PolarGrid stroke={colors.grid} />
          <PolarAngleAxis
            dataKey="facet"
            tick={{ fill: colors.inkSecondary, fontSize: 12 }}
          />
          <PolarRadiusAxis
            domain={[0, 100]}
            tick={{ fill: colors.muted, fontSize: 10 }}
            stroke={colors.baseline}
            tickCount={5}
          />
          <Radar
            isAnimationActive={animate}
            name="Your score"
            dataKey="score"
            stroke={colors.series1}
            strokeWidth={2}
            fill={colors.series1}
            fillOpacity={0.18}
            dot={{ r: 4, fill: colors.series1, stroke: colors.surface, strokeWidth: 2 }}
          />
          <Tooltip
            content={({ active, payload }) =>
              active && payload?.length ? (
                <TooltipShell>
                  <p className="font-medium text-[var(--text-primary)]">
                    {payload[0].payload.facet}
                  </p>
                  <p className="text-[var(--text-secondary)]">{payload[0].value}% of maximum</p>
                </TooltipShell>
              ) : null
            }
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Horizontal per-question breakdown, colored by domain. */
export function QuestionBars({ answers }) {
  const colors = useThemeColors()
  const animate = useChartAnimation()
  const domainColor = {
    inattention: colors.series1,
    hyperactivity: colors.series2,
  }
  const data = QUESTIONS.map((q) => ({
    name: `Q${q.id}`,
    value: answers[q.id] ?? 0,
    domain: q.domain,
    text: q.text,
  }))

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-4 text-sm text-[var(--text-secondary)]">
        {Object.values(DOMAINS).map((d) => (
          <span key={d.key} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 rounded-sm"
              style={{ background: domainColor[d.key] }}
            />
            {d.label}
          </span>
        ))}
      </div>
      <div className="h-[480px] w-full" role="img" aria-label="Bar chart of each question's response">
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }} barCategoryGap={4}>
            <XAxis
              type="number"
              domain={[0, 4]}
              ticks={[0, 1, 2, 3, 4]}
              tickFormatter={(v) => SCALE[v].label}
              tick={{ fill: colors.muted, fontSize: 11 }}
              stroke={colors.baseline}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={36}
              tick={{ fill: colors.inkSecondary, fontSize: 11 }}
              stroke={colors.baseline}
            />
            <Tooltip
              cursor={{ fill: colors.grid, fillOpacity: 0.4 }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <TooltipShell>
                    <p className="max-w-64 font-medium text-[var(--text-primary)]">
                      {payload[0].payload.text}
                    </p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      {SCALE[payload[0].value].label} ·{' '}
                      {DOMAINS[payload[0].payload.domain].label}
                    </p>
                  </TooltipShell>
                ) : null
              }
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={14} isAnimationActive={animate}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={domainColor[entry.domain]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

/** Accessible table fallback for all chart data. */
export function DataTable({ answers }) {
  return (
    <details className="mt-4">
      <summary className="cursor-pointer text-sm text-[var(--text-secondary)]">
        View responses as a table
      </summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] text-[var(--text-muted)]">
              <th className="py-2 pr-3 font-medium">#</th>
              <th className="py-2 pr-3 font-medium">Question</th>
              <th className="py-2 pr-3 font-medium">Domain</th>
              <th className="py-2 font-medium">Response</th>
            </tr>
          </thead>
          <tbody>
            {QUESTIONS.map((q) => (
              <tr key={q.id} className="border-b border-[var(--border)] text-[var(--text-secondary)]">
                <td className="py-2 pr-3 tabular-nums">{q.id}</td>
                <td className="py-2 pr-3">{q.text}</td>
                <td className="py-2 pr-3">{DOMAINS[q.domain].label}</td>
                <td className="py-2">{SCALE[answers[q.id] ?? 0].label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}
