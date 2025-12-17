import { useEffect } from 'react'
import SunIcon from '../../immagini/navbar/sole.svg'
import MoonIcon from '../../immagini/navbar/luna.svg'

export default function ThemeToggle() {
  useEffect(() => {
    const body = document.body
    const saved = localStorage.getItem('darkmode')
    const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (saved === 'active' || (!saved && prefers)) {
      body.classList.add('darkmode')
    } else {
      body.classList.remove('darkmode')
    }
  }, [])

  const toggle = () => {
    const body = document.body
    const isDark = body.classList.contains('darkmode')
    if (isDark) {
      body.classList.remove('darkmode')
      localStorage.removeItem('darkmode')
    } else {
      body.classList.add('darkmode')
      localStorage.setItem('darkmode', 'active')
    }
  }

  return (
    <button id="theme-switch" onClick={toggle} aria-label="Cambia tema">
      <img src={SunIcon} alt="Tema chiaro" className="icon-sun" />
      <img src={MoonIcon} alt="Tema scuro" className="icon-moon" />
    </button>
  )
}
