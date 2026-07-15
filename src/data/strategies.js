/**
 * Evidence-informed, non-medical behavioral strategies for executive
 * function support, grouped by the facet they target. Sources of the
 * underlying techniques: CBT-for-adult-ADHD literature (Safren et al.),
 * implementation-intention & habit research (Gollwitzer; Fogg; Clear),
 * time-management research (Cirillo's Pomodoro), and common
 * occupational-therapy environmental-design practice.
 *
 * None of this is medical advice or a substitute for treatment.
 */

export const STRATEGIES = {
  focus: [
    {
      title: 'Pomodoro sprints (25/5)',
      tag: 'Time boxing',
      description:
        'Attention is easier to sustain when it has a visible finish line. Work in short, timed sprints with built-in recovery.',
      steps: [
        'Pick ONE task and write it on paper before starting.',
        'Set a visible 25-minute timer (physical timers beat phone timers — no unlock temptation).',
        'When the timer rings, take a real 5-minute break: stand up, move, hydrate. No feeds.',
        'After 4 sprints, take a 20-30 minute break. Track sprints with tally marks for a small dopamine reward.',
      ],
    },
    {
      title: 'Distraction parking lot',
      tag: 'Attention capture',
      description:
        'Intrusive thoughts ("check that thing!") derail focus because your brain fears losing them. Externalize them instead of following them.',
      steps: [
        'Keep one index card or sticky note next to you while working.',
        'When an off-task thought appears, write 2-3 words on the card and return to the task.',
        'Review the card only during breaks — most items will no longer feel urgent.',
      ],
    },
    {
      title: 'Design a low-stimulation focus zone',
      tag: 'Environmental design',
      description:
        'Willpower loses to environment. Reduce the number of things competing for your attention before you start.',
      steps: [
        'Phone in another room (or in a drawer, on silent, screen down — distance matters).',
        'One screen, one window, one tab where possible. Full-screen the work app.',
        'Use noise that masks noise: brown noise, instrumental playlists, or earplugs.',
        'Keep a "focus object" (fidget, putty) for the restless hand — it absorbs motion without absorbing attention.',
      ],
    },
  ],
  organization: [
    {
      title: 'Everything has ONE home',
      tag: 'Environmental design',
      description:
        'Misplacing things is a memory-load problem. Remove the memory step: locations, not recall.',
      steps: [
        'Choose a single launch pad by the door: keys, wallet, badge, headphones live there and nowhere else.',
        'Use open storage (hooks, bowls, clear bins) — out of sight is out of mind, so keep daily items visible.',
        'Apply the "one-touch rule": when you put something down, put it in its home, not "somewhere for now".',
      ],
    },
    {
      title: 'The 10-minute reset ritual',
      tag: 'Habit stacking',
      description:
        'Big cleanups are aversive; tiny scheduled resets prevent them from being needed.',
      steps: [
        'Stack it on an existing anchor: "After I finish dinner, I reset my desk/kitchen for 10 minutes."',
        'Set a timer — the deadline makes it a game and guarantees it ends.',
        'Stop when the timer rings even if unfinished. Consistency beats completeness.',
      ],
    },
    {
      title: 'Capture everything in one inbox',
      tag: 'External memory',
      description:
        'Sticky notes, texts-to-self, and mental notes scatter. A single trusted capture point keeps commitments from leaking.',
      steps: [
        'Pick ONE capture tool (a pocket notebook or one notes app) and use it for every commitment.',
        'Process it once a day: each item becomes a calendar entry, a task, or gets deleted.',
        'Never reorganize the system when overwhelmed — that is procrastination wearing a productivity costume.',
      ],
    },
  ],
  memory: [
    {
      title: 'Calendar as external brain',
      tag: 'External memory',
      description:
        'Prospective memory ("remember to remember") is the most ADHD-taxed system. Outsource it completely.',
      steps: [
        'Every appointment goes in the calendar the moment it is made — in front of the person if needed.',
        'Set two alarms per event: one at "get ready" time, one at "leave now" time.',
        'Add a weekly 15-minute "Sunday preview" to read the coming week aloud.',
      ],
    },
    {
      title: 'Finish-line checklists',
      tag: 'Task scaffolding',
      description:
        'Losing steam on final details is classic executive fatigue. A pre-written ending removes decisions when energy is lowest.',
      steps: [
        'When starting a project, write the "last 10%" checklist first (send, file, clean up, confirm).',
        'Make the final step laughably small: "attach file and press send".',
        'Pair the boring ending with a reward you only get after ("closing credits" playlist, favorite snack).',
      ],
    },
    {
      title: 'If-then implementation intentions',
      tag: 'Habit science',
      description:
        'Vague intentions evaporate. Pre-deciding the trigger roughly doubles follow-through in habit research.',
      steps: [
        'Format: "If/when [specific situation], then I will [specific action]."',
        'Example: "When I close my laptop at 5pm, I put tomorrow\'s first task on a sticky note on the keyboard."',
        'Write a maximum of 2-3 active if-then rules at a time. More becomes noise.',
      ],
    },
  ],
  activation: [
    {
      title: 'The 2-minute launch',
      tag: 'Activation',
      description:
        'Task paralysis is about starting, not doing. Shrink the entry point until it is smaller than the resistance.',
      steps: [
        'Commit only to the first 2 minutes: "open the document and write one ugly sentence".',
        'Give yourself explicit permission to stop after 2 minutes — you rarely will (task inertia works both ways).',
        'Name the next physical action, not the project: "email Sam" not "sort out the budget".',
      ],
    },
    {
      title: 'Body doubling',
      tag: 'Social scaffolding',
      description:
        'Working alongside another person — silently, in person or on a video call — reliably lowers the activation barrier for many ADHD adults.',
      steps: [
        'Schedule a 50-minute co-working block with a friend or an online body-doubling room.',
        'Open the session by each stating your one goal out loud.',
        'Close by reporting what you did. Gentle accountability, no judgment.',
      ],
    },
    {
      title: 'Dopamine-friendly task design',
      tag: 'Motivation design',
      description:
        'ADHD brains under-respond to distant rewards. Move the reward closer and make progress visible.',
      steps: [
        'Break work into units small enough to finish in one sitting, and check them off on paper — the tick is the reward.',
        'Use "temptation bundling": pair a boring task with something pleasant allowed only during it (podcast + laundry).',
        'Race the clock: "how much can I clear in 10 minutes?" turns a chore into a game.',
      ],
    },
  ],
  restlessness: [
    {
      title: 'Schedule the motor, don\'t fight it',
      tag: 'Movement',
      description:
        'Physical restlessness is energy demanding an outlet. Regular movement measurably improves attention for hours afterwards.',
      steps: [
        'Anchor 20-30 minutes of real movement (walk, run, gym, dance) to the same daily trigger, e.g. right after waking.',
        'Insert micro-movement between tasks: 10 squats or a stair lap every Pomodoro break.',
        'In long meetings, use legal outlets: doodling, note-taking by hand, a quiet fidget, or standing at the back.',
      ],
    },
    {
      title: 'Active relaxation, not forced stillness',
      tag: 'Downregulation',
      description:
        '"Just relax" fails when your idle speed is high. Wind down through the body, not around it.',
      steps: [
        'Replace "sit and relax" with walking calls, stretching while watching shows, or shower-then-dim-lights routines.',
        'Try 3 minutes of slow breathing (4 counts in, 6 counts out) — longer exhales downshift the nervous system.',
        'Protect a consistent sleep window with a "shutdown alarm" 45 minutes before bed; poor sleep amplifies every symptom on this list.',
      ],
    },
  ],
  impulsivity: [
    {
      title: 'The sacred pause',
      tag: 'Response inhibition',
      description:
        'You cannot delete impulses, but you can lengthen the gap between impulse and action.',
      steps: [
        'In conversation, adopt one physical anchor: a slow breath, or pressing thumb to finger, before responding.',
        'Practice WAIT — "Why Am I Talking?" — in low-stakes meetings first.',
        'For purchases and messages: a 24-hour rule for anything over a set amount, and a drafts folder for spicy replies.',
      ],
    },
    {
      title: 'Listening with your hands',
      tag: 'Conversation',
      description:
        'Interrupting is usually enthusiasm plus fear of forgetting. Capture the thought instead of releasing it.',
      steps: [
        'Keep a notepad in conversations; jot the keyword of what you want to say, then return to listening.',
        'Ask one question before offering your take — it buys the pause and improves the conversation.',
        'Tell trusted people what you are practicing; a shared signal makes correction friendly, not shameful.',
      ],
    },
  ],
}

/** Universal keystone habits recommended in every plan. */
export const KEYSTONES = [
  {
    title: 'Protect sleep like infrastructure',
    detail:
      'A consistent 7-9 hour sleep window is the single highest-leverage non-medical intervention for attention, mood, and impulse control.',
  },
  {
    title: 'Move daily',
    detail:
      '20+ minutes of moderate exercise reliably improves executive function for several hours — treat it as a focus tool, not a fitness chore.',
  },
  {
    title: 'One system, kept boring',
    detail:
      'One calendar, one task list, one capture inbox. Resist the urge to rebuild your system when overwhelmed; friction lives in the switching.',
  },
]

/**
 * Build a personalized plan from scored facets: the 3 heaviest facets
 * (above a minimal floor) each contribute their strategies.
 */
export function buildActionPlan(facets) {
  const ranked = [...facets].sort((a, b) => b.pct - a.pct)
  const targets = ranked.filter((f) => f.pct >= 25).slice(0, 3)
  const focusAreas = (targets.length > 0 ? targets : ranked.slice(0, 2)).map((facet) => ({
    facet,
    strategies: STRATEGIES[facet.key] ?? [],
  }))
  return { focusAreas, keystones: KEYSTONES }
}
