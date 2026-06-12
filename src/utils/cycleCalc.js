// src/utils/cycleCalc.js
// Client-side cycle prediction logic

import { addDays, differenceInDays, format, parseISO, startOfDay, isWithinInterval } from 'date-fns'

/**
 * Predict next period start date
 * @param {string} lastPeriodStart - ISO date string
 * @param {number} avgCycleLength - days
 * @returns {Date}
 */
export function predictNextPeriod(lastPeriodStart, avgCycleLength = 28) {
  if (!lastPeriodStart) return null
  const start = typeof lastPeriodStart === 'string' ? parseISO(lastPeriodStart) : lastPeriodStart
  return addDays(start, avgCycleLength)
}

/**
 * Calculate current cycle phase
 * @param {string} lastPeriodStart
 * @param {number} avgCycleLength
 * @param {number} avgPeriodDuration
 * @returns {{ phase: string, dayInCycle: number, daysRemaining: number }}
 */
export function getCurrentPhase(lastPeriodStart, avgCycleLength = 28, avgPeriodDuration = 5) {
  if (!lastPeriodStart) return { phase: 'unknown', dayInCycle: 0, daysRemaining: 0 }

  const start = typeof lastPeriodStart === 'string' ? parseISO(lastPeriodStart) : lastPeriodStart
  const today = startOfDay(new Date())
  const dayInCycle = differenceInDays(today, start) % avgCycleLength + 1

  let phase
  if (dayInCycle <= avgPeriodDuration) {
    phase = 'menstrual'
  } else if (dayInCycle <= 13) {
    phase = 'follicular'
  } else if (dayInCycle === 14 || dayInCycle === 15) {
    phase = 'ovulation'
  } else {
    phase = 'luteal'
  }

  const cycleStart = addDays(start, Math.floor(differenceInDays(today, start) / avgCycleLength) * avgCycleLength)
  const nextPeriod = addDays(cycleStart, avgCycleLength)
  const daysRemaining = differenceInDays(nextPeriod, today)

  return { phase, dayInCycle, daysRemaining }
}

/**
 * Get fertility window (days 10–16 of cycle)
 * @param {string} lastPeriodStart
 * @param {number} avgCycleLength
 * @returns {{ start: Date, end: Date, ovulation: Date }}
 */
export function getFertilityWindow(lastPeriodStart, avgCycleLength = 28) {
  if (!lastPeriodStart) return null
  const start = typeof lastPeriodStart === 'string' ? parseISO(lastPeriodStart) : lastPeriodStart
  const today = startOfDay(new Date())
  const cyclesElapsed = Math.floor(differenceInDays(today, start) / avgCycleLength)
  const currentCycleStart = addDays(start, cyclesElapsed * avgCycleLength)

  return {
    start: addDays(currentCycleStart, 9),       // day 10
    ovulation: addDays(currentCycleStart, 13),  // day 14
    end: addDays(currentCycleStart, 15),         // day 16
  }
}

/**
 * Get PMS window (days 21–28)
 */
export function getPMSWindow(lastPeriodStart, avgCycleLength = 28) {
  if (!lastPeriodStart) return null
  const start = typeof lastPeriodStart === 'string' ? parseISO(lastPeriodStart) : lastPeriodStart
  const today = startOfDay(new Date())
  const cyclesElapsed = Math.floor(differenceInDays(today, start) / avgCycleLength)
  const currentCycleStart = addDays(start, cyclesElapsed * avgCycleLength)

  return {
    start: addDays(currentCycleStart, 20),
    end: addDays(currentCycleStart, avgCycleLength - 1),
  }
}

/**
 * Build calendar markers for a given month
 * @returns {Map<string, { type: string, marker: string }>}
 */
export function buildCalendarMarkers(cycles, lastPeriodStart, avgCycleLength, avgPeriodDuration, fertilityEnabled) {
  const markers = new Map()

  // Mark actual logged cycles
  cycles?.forEach(cycle => {
    const s = parseISO(cycle.start_date)
    const duration = cycle.period_duration || avgPeriodDuration
    for (let i = 0; i < duration; i++) {
      const d = format(addDays(s, i), 'yyyy-MM-dd')
      markers.set(d, { type: 'period', marker: '♥' })
    }
  })

  if (!lastPeriodStart) return markers

  // Predict next 3 cycles
  const start = parseISO(lastPeriodStart)
  for (let c = 0; c < 3; c++) {
    const cycleStart = addDays(start, (c + 1) * avgCycleLength)

    // Predicted period
    for (let i = 0; i < avgPeriodDuration; i++) {
      const d = format(addDays(cycleStart, i), 'yyyy-MM-dd')
      if (!markers.has(d)) {
        markers.set(d, { type: 'predicted_period', marker: '♥' })
      }
    }

    if (fertilityEnabled) {
      // Fertile window
      for (let i = 9; i <= 15; i++) {
        const d = format(addDays(cycleStart, i), 'yyyy-MM-dd')
        if (!markers.has(d)) {
          markers.set(d, { type: 'fertile', marker: '✿' })
        }
      }
      // Ovulation
      const ovDay = format(addDays(cycleStart, 13), 'yyyy-MM-dd')
      markers.set(ovDay, { type: 'ovulation', marker: '★' })
    }

    // PMS window
    for (let i = 20; i < avgCycleLength; i++) {
      const d = format(addDays(cycleStart, i), 'yyyy-MM-dd')
      if (!markers.has(d)) {
        markers.set(d, { type: 'pms', marker: '◆' })
      }
    }
  }

  return markers
}

/**
 * Calculate average cycle length from cycle history
 */
export function calcAvgCycleLength(cycles) {
  if (!cycles || cycles.length < 2) return 28
  const lengths = []
  const sorted = [...cycles].sort((a, b) => new Date(a.start_date) - new Date(b.start_date))
  for (let i = 1; i < sorted.length; i++) {
    const diff = differenceInDays(parseISO(sorted[i].start_date), parseISO(sorted[i - 1].start_date))
    if (diff > 10 && diff < 60) lengths.push(diff)
  }
  if (lengths.length === 0) return 28
  return Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
}

export const PHASE_INFO = {
  menstrual: {
    label: 'Menstrual Phase',
    icon: '🌑',
    color: '#ff4466',
    description: 'Your body is shedding the uterine lining. Rest and gentle movement help.',
  },
  follicular: {
    label: 'Follicular Phase',
    icon: '🌱',
    color: '#ffaa00',
    description: 'Estrogen rises. Energy increases — great time for new projects!',
  },
  ovulation: {
    label: 'Ovulation Phase',
    icon: '⭐',
    color: '#00ddaa',
    description: 'Peak fertility window. You may feel your best right now.',
  },
  luteal: {
    label: 'Luteal Phase',
    icon: '🌕',
    color: '#9966ff',
    description: 'Progesterone rises. Wind down, self-care, and listen to your body.',
  },
}

export const PARTNER_TIPS = {
  menstrual:  "She may be in her menstrual phase — warmth, rest, and comfort food go a long way 🌸",
  follicular: "She's in her follicular phase — energy is returning! Great time for fun plans together ✨",
  ovulation:  "Ovulation phase — she's likely feeling vibrant and social. Enjoy it together ⭐",
  luteal:     "Luteal phase — she may need extra comfort and understanding. Low stress helps 💜",
}
