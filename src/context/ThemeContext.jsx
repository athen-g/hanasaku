// src/context/ThemeContext.jsx
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

const THEMES = ['sakura', 'grape', 'matrix']
const TILE_CLASSES = {
  sakura: 'bg-tile-sakura',
  grape:  'bg-tile-grape',
  matrix: 'bg-tile-matrix',
}

export function ThemeProvider({ children, initialTheme = 'sakura' }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('hanasaku_theme') || initialTheme
  })

  useEffect(() => {
    // Apply theme to root
    document.documentElement.setAttribute('data-theme', theme)

    // Swap tile background class on body
    THEMES.forEach(t => document.body.classList.remove(TILE_CLASSES[t]))
    document.body.classList.add(TILE_CLASSES[theme])

    localStorage.setItem('hanasaku_theme', theme)
  }, [theme])

  const cycleTheme = () => {
    const idx = THEMES.indexOf(theme)
    setTheme(THEMES[(idx + 1) % THEMES.length])
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
