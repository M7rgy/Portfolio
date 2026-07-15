/**
 * 18-item adult ADHD self-screening questionnaire.
 *
 * Item wording and structure are adapted from the publicly available
 * Adult ADHD Self-Report Scale (ASRS v1.1) Symptom Checklist
 * (WHO Composite International Diagnostic Interview), which maps onto
 * the 18 DSM criteria for adult ADHD.
 *
 * Part A (items 1-6) is the validated six-question screener.
 * Screener rule: items 1-3 count as positive at "Sometimes" or above;
 * items 4-6 count as positive at "Often" or above. Four or more
 * positive Part A responses indicate symptoms highly consistent with
 * adult ADHD and warrant professional evaluation.
 *
 * This tool is educational self-screening only — never a diagnosis.
 */

export const SCALE = [
  { value: 0, label: 'Never' },
  { value: 1, label: 'Rarely' },
  { value: 2, label: 'Sometimes' },
  { value: 3, label: 'Often' },
  { value: 4, label: 'Very often' },
]

export const DOMAINS = {
  inattention: { key: 'inattention', label: 'Inattention' },
  hyperactivity: { key: 'hyperactivity', label: 'Hyperactivity / Impulsivity' },
}

export const FACETS = {
  focus: { key: 'focus', label: 'Focus & distractibility', domain: 'inattention' },
  organization: { key: 'organization', label: 'Organization & order', domain: 'inattention' },
  memory: { key: 'memory', label: 'Memory & follow-through', domain: 'inattention' },
  activation: { key: 'activation', label: 'Task initiation', domain: 'inattention' },
  restlessness: { key: 'restlessness', label: 'Restlessness', domain: 'hyperactivity' },
  impulsivity: { key: 'impulsivity', label: 'Impulsivity', domain: 'hyperactivity' },
}

// threshold = minimum response value that counts as a "positive" screen
// for that item (Part A screener shading rule).
export const QUESTIONS = [
  {
    id: 1,
    part: 'A',
    domain: 'inattention',
    facet: 'memory',
    threshold: 2,
    text: 'How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?',
  },
  {
    id: 2,
    part: 'A',
    domain: 'inattention',
    facet: 'organization',
    threshold: 2,
    text: 'How often do you have difficulty getting things in order when you have to do a task that requires organization?',
  },
  {
    id: 3,
    part: 'A',
    domain: 'inattention',
    facet: 'memory',
    threshold: 2,
    text: 'How often do you have problems remembering appointments or obligations?',
  },
  {
    id: 4,
    part: 'A',
    domain: 'inattention',
    facet: 'activation',
    threshold: 3,
    text: 'When you have a task that requires a lot of thought, how often do you avoid or delay getting started?',
  },
  {
    id: 5,
    part: 'A',
    domain: 'hyperactivity',
    facet: 'restlessness',
    threshold: 3,
    text: 'How often do you fidget or squirm with your hands or feet when you have to sit down for a long time?',
  },
  {
    id: 6,
    part: 'A',
    domain: 'hyperactivity',
    facet: 'restlessness',
    threshold: 3,
    text: 'How often do you feel overly active and compelled to do things, as if you were driven by a motor?',
  },
  {
    id: 7,
    part: 'B',
    domain: 'inattention',
    facet: 'focus',
    threshold: 3,
    text: 'How often do you make careless mistakes when you have to work on a boring or difficult project?',
  },
  {
    id: 8,
    part: 'B',
    domain: 'inattention',
    facet: 'focus',
    threshold: 3,
    text: 'How often do you have difficulty keeping your attention when you are doing boring or repetitive work?',
  },
  {
    id: 9,
    part: 'B',
    domain: 'inattention',
    facet: 'focus',
    threshold: 3,
    text: 'How often do you have difficulty concentrating on what people are saying to you, even when they are speaking to you directly?',
  },
  {
    id: 10,
    part: 'B',
    domain: 'inattention',
    facet: 'organization',
    threshold: 3,
    text: 'How often do you misplace or have difficulty finding things at home or at work?',
  },
  {
    id: 11,
    part: 'B',
    domain: 'inattention',
    facet: 'focus',
    threshold: 3,
    text: 'How often are you distracted by activity or noise around you?',
  },
  {
    id: 12,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'restlessness',
    threshold: 3,
    text: 'How often do you leave your seat in meetings or other situations in which you are expected to remain seated?',
  },
  {
    id: 13,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'restlessness',
    threshold: 3,
    text: 'How often do you feel restless or fidgety?',
  },
  {
    id: 14,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'restlessness',
    threshold: 3,
    text: 'How often do you have difficulty unwinding and relaxing when you have time to yourself?',
  },
  {
    id: 15,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'impulsivity',
    threshold: 3,
    text: 'How often do you find yourself talking too much when you are in social situations?',
  },
  {
    id: 16,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'impulsivity',
    threshold: 3,
    text: 'When you are in a conversation, how often do you find yourself finishing the sentences of the people you are talking to, before they can finish them themselves?',
  },
  {
    id: 17,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'impulsivity',
    threshold: 3,
    text: 'How often do you have difficulty waiting your turn in situations when turn taking is required?',
  },
  {
    id: 18,
    part: 'B',
    domain: 'hyperactivity',
    facet: 'impulsivity',
    threshold: 3,
    text: 'How often do you interrupt others when they are busy?',
  },
]
