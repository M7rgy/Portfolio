import { useEffect, useState } from 'react'

// Recharts needs concrete color values (SVG presentation attributes don't
// resolve CSS var()), so mirror the CSS custom properties here and switch
// on the same media query the stylesheet uses.
const LIGHT = {
  series1: '#2a78d6',
  series2: '#008300',
  ink: '#0b0b0b',
  inkSecondary: '#52514e',
  muted: '#898781',
  grid: '#e1e0d9',
  baseline: '#c3c2b7',
  surface: '#fcfcfb',
}

const DARK = {
  series1: '#3987e5',
  series2: '#008300',
  ink: '#ffffff',
  inkSecondary: '#c3c2b7',
  muted: '#898781',
  grid: '#2c2c2a',
  baseline: '#383835',
  surface: '#1a1a19',
}

export function useThemeColors() {
  const [dark, setDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return dark ? DARK : LIGHT
}

/** Charts skip their entry animation when the user prefers reduced motion. */
export function useChartAnimation() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
