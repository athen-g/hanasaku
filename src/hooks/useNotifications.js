// src/hooks/useNotifications.js
// Schedules Web Notifications API reminders

import { useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'
import { predictNextPeriod, getFertilityWindow } from '@/utils/cycleCalc'
import { differenceInDays, addDays, format } from 'date-fns'

export function useNotifications() {
  const { profile } = useAuth()

  useEffect(() => {
    if (!profile || !('Notification' in window)) return
    if (Notification.permission !== 'granted') return

    const now = new Date()

    // Period reminder — 2 days before
    if (profile.last_period_start) {
      const nextPeriod = predictNextPeriod(profile.last_period_start, profile.avg_cycle_length)
      const daysUntil = differenceInDays(nextPeriod, now)

      if (daysUntil === 2) {
        scheduleNotification(
          '🌸 Hanasaku Reminder',
          `Your period is due in 2 days (${format(nextPeriod, 'MMM d')})`,
          0
        )
      }

      // Fertile window reminder
      if (profile.fertility_tracking_enabled) {
        const fw = getFertilityWindow(profile.last_period_start, profile.avg_cycle_length)
        if (fw && differenceInDays(fw.start, now) === 0) {
          scheduleNotification(
            '✿ Fertile Window Starting',
            `Your fertile window begins today! Ovulation expected around ${format(fw.ovulation, 'MMM d')}`,
            0
          )
        }
      }
    }
  }, [profile])
}

function scheduleNotification(title, body, delayMs = 0) {
  if (Notification.permission !== 'granted') return
  setTimeout(() => {
    try {
      new Notification(title, {
        body,
        icon: '/favicon.svg',
        badge: '/favicon.svg',
        tag: title,
      })
    } catch (e) {
      console.warn('Notification failed:', e)
    }
  }, delayMs)
}

export function requestNotificationPermission() {
  if (!('Notification' in window)) return Promise.resolve('denied')
  return Notification.requestPermission()
}

export default useNotifications
