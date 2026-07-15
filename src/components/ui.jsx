export function Card({ children, className = '' }) {
  return (
    <section
      className={`rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-6 ${className}`}
    >
      {children}
    </section>
  )
}

export function SectionTitle({ children, sub }) {
  return (
    <header className="mb-4">
      <h2 className="text-lg font-semibold text-[var(--text-primary)]">{children}</h2>
      {sub && <p className="mt-1 text-sm text-[var(--text-secondary)]">{sub}</p>}
    </header>
  )
}

export function StatTile({ label, value, detail, accent }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-5">
      <p className="text-sm text-[var(--text-secondary)]">{label}</p>
      <p className="mt-1 flex items-baseline gap-2 text-3xl font-semibold text-[var(--text-primary)]">
        {accent && (
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full" style={{ background: accent }} />
        )}
        {value}
      </p>
      {detail && <p className="mt-1 text-sm text-[var(--text-muted)]">{detail}</p>}
    </div>
  )
}

export function DisclaimerBanner({ compact = false }) {
  return (
    <div
      role="note"
      className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] px-4 py-3 text-sm text-[var(--text-secondary)]"
    >
      <strong className="text-[var(--text-primary)]">
        Educational self-screening only — not a medical diagnosis.
      </strong>{' '}
      {!compact && (
        <>
          This tool is based on public screening criteria (ASRS v1.1) and cannot diagnose ADHD or
          any condition. Only a qualified clinician can do that. Your answers never leave this
          device.
        </>
      )}
    </div>
  )
}
