import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

const getInitialDark = () => {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark')
  }
  return false
}

const applyTheme = (isDark) => {
  document.documentElement.classList.toggle('dark', isDark)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', isDark ? '#101412' : '#121614')
  }
}

export const useTheme = () => {
  const [isDark, setIsDark] = useState(getInitialDark)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (event) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return
      } catch {
        // Ignore storage errors and follow system preference
      }
      applyTheme(event.matches)
      setIsDark(event.matches)
    }

    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      applyTheme(next)
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  return { isDark, toggleTheme }
}
