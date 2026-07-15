import { QUESTIONS, FACETS } from '../data/questions.js'

export const CATEGORY = {
  LOW: 'low',
  MODERATE: 'moderate',
  HIGH: 'high',
}

export const CATEGORY_META = {
  [CATEGORY.LOW]: {
    label: 'Low',
    headline: 'Low likelihood of ADHD-consistent traits',
    summary:
      'Your responses show few frequent executive-function struggles. The strategies below can still sharpen focus and organization, but nothing in this screening points strongly toward ADHD.',
  },
  [CATEGORY.MODERATE]: {
    label: 'Moderate',
    headline: 'Moderate executive-function strain',
    summary:
      'Some of your responses match patterns commonly reported by adults with ADHD, but below the screener threshold. Targeted habits and environment changes usually help a lot at this level — and if these struggles impair work, study, or relationships, a professional evaluation is still worthwhile.',
  },
  [CATEGORY.HIGH]: {
    label: 'High',
    headline: 'Highly consistent with adult ADHD traits',
    summary:
      'Your Part A screener responses meet the threshold that research associates with symptoms highly consistent with adult ADHD. This is not a diagnosis — but it is a strong signal that a professional evaluation would be valuable.',
  },
}

/**
 * Score a completed questionnaire.
 * @param {Record<number, number>} answers map of question id -> response value (0-4)
 */
export function scoreAssessment(answers) {
  const partA = QUESTIONS.filter((q) => q.part === 'A')
  const partAPositives = partA.filter((q) => answers[q.id] >= q.threshold).length

  const domainScores = { inattention: 0, hyperactivity: 0 }
  const domainMax = { inattention: 0, hyperactivity: 0 }
  const flaggedItems = []

  for (const q of QUESTIONS) {
    const v = answers[q.id] ?? 0
    domainScores[q.domain] += v
    domainMax[q.domain] += 4
    if (v >= q.threshold) flaggedItems.push(q.id)
  }

  const total = domainScores.inattention + domainScores.hyperactivity
  const totalMax = domainMax.inattention + domainMax.hyperactivity

  // Facet scores normalized to 0-100 for the radar view.
  const facets = Object.values(FACETS).map((facet) => {
    const items = QUESTIONS.filter((q) => q.facet === facet.key)
    const raw = items.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0)
    const max = items.length * 4
    return {
      ...facet,
      raw,
      max,
      pct: Math.round((raw / max) * 100),
    }
  })

  // Categorization heuristic (documented in the UI):
  // - HIGH: validated ASRS Part A rule — 4+ positive screener items.
  // - MODERATE: 2-3 Part A positives, or overall symptom load >= 40%.
  // - LOW: everything else.
  let category = CATEGORY.LOW
  if (partAPositives >= 4) {
    category = CATEGORY.HIGH
  } else if (partAPositives >= 2 || total / totalMax >= 0.4) {
    category = CATEGORY.MODERATE
  }

  return {
    category,
    partAPositives,
    partATotal: partA.length,
    domainScores,
    domainMax,
    total,
    totalMax,
    facets,
    flaggedItems,
    answers,
    completedAt: new Date().toISOString(),
  }
}
