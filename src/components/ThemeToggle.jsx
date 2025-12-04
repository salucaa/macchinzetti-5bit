import { useEffect } from 'react'

export default function ThemeToggle() {
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const body = document.body
    body.classList.remove('light-mode', 'dark-mode')
    body.classList.add(prefersDark ? 'dark-mode' : 'light-mode')
  }, [])

  const toggle = () => {
    const body = document.body
    body.classList.toggle('dark-mode')
    body.classList.toggle('light-mode')
  }

  return (
    <button id="toggleTheme" onClick={toggle}>
      Cambia tema
    </button>
  )
}