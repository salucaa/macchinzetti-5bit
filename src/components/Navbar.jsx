import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Logo2 from '../../immagini/navbar/logo2.png'         // Desktop: Dark Mode
import Logo2Blu from '../../immagini/navbar/logo2Blu.png'   // Desktop: Light Mode
import LogoMobile from '../../immagini/navbar/logo.png'     // Mobile: Dark Mode
import LogoMobileBlu from '../../immagini/navbar/logo2-blu.png' // Mobile: Light Mode
import SunIcon from '../../immagini/navbar/sole.svg'
import MoonIcon from '../../immagini/navbar/luna.svg'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [theme, setTheme] = useState('light')

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      document.body.classList.add('darkmode')
      setTheme('dark')
    } else {
      setTheme('light')
    }

    let lastScrollY = window.scrollY
    const onScroll = () => {
      if (!navRef.current || menuOpen) return
      const currentY = window.scrollY
      if (currentY <= 50) {
        navRef.current.classList.remove('hidden')
      } else if (currentY > lastScrollY) {
        navRef.current.classList.add('hidden')
      } else {
        navRef.current.classList.remove('hidden')
      }
      lastScrollY = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  const toggleTheme = () => {
    const body = document.body
    if (body.classList.contains('darkmode')) {
      body.classList.remove('darkmode')
      localStorage.setItem('theme', 'light')
      setTheme('light')
    } else {
      body.classList.add('darkmode')
      localStorage.setItem('theme', 'dark')
      setTheme('dark')
    }
    window.dispatchEvent(new Event('themeChange'))
  }

  const closeMenu = () => setMenuOpen(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchText.trim()) {
      navigate(`/vetrina?q=${encodeURIComponent(searchText.trim())}`)
      closeMenu()
    }
  }

  return (
    <>
      <div id="nav-trigger" onMouseEnter={() => navRef.current?.classList.remove('hidden')}></div>

      <nav className="navbar" ref={navRef}>
        <div className="nav-container">

          {/* Hamburger - mobile only, on the LEFT */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>

          {/* Logo dinamico - centered on mobile */}
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <img src={theme === 'dark' ? Logo2 : Logo2Blu} alt="logo S4L" className="logo-desktop" />
            <img src={theme === 'dark' ? LogoMobile : LogoMobileBlu} alt="logo S4L" className="logo-mobile" />
          </Link>

          {/* Search - desktop only */}
          <div className="nav-search">
            <form className="search-form" onSubmit={handleSearch}>
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input
                className="search-input"
                placeholder="Cerca prodotti..."
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              {searchText && (
                <button className="search-clear" type="button" onClick={() => setSearchText('')}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </form>
          </div>

          {/* Desktop links */}
          <ul className="nav-links-desktop">
            <li><Link to="/chi-siamo"><i className="fa-solid fa-users"></i> Chi Siamo</Link></li>
            <li><Link to="/vetrina"><i className="fa-solid fa-store"></i> Vetrina</Link></li>
            <li><Link to="/sostieni"><i className="fa-solid fa-heart"></i> Sostieni</Link></li>
            <li><Link to="/contatti"><i className="fa-solid fa-envelope"></i> Contatti</Link></li>
          </ul>

          {/* Theme toggle - on the RIGHT */}
          <button className="theme-btn" onClick={toggleTheme} aria-label="Cambia tema">
            <img src={SunIcon} alt="Chiaro" className="icon-sun" />
            <img src={MoonIcon} alt="Scuro" className="icon-moon" />
          </button>

        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`mobile-overlay${menuOpen ? ' open' : ''}`} onClick={closeMenu}></div>

      {/* Mobile drawer menu */}
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <ul>
          <li><Link to="/" onClick={closeMenu}><i className="fa-solid fa-house"></i> Home</Link></li>
          <li><Link to="/vetrina" onClick={closeMenu}><i className="fa-solid fa-store"></i> Vetrina</Link></li>
          <li><Link to="/chi-siamo" onClick={closeMenu}><i className="fa-solid fa-users"></i> Chi Siamo</Link></li>
          <li><Link to="/sostieni" onClick={closeMenu}><i className="fa-solid fa-heart"></i> Sostieni</Link></li>
          <li><Link to="/contatti" onClick={closeMenu}><i className="fa-solid fa-envelope"></i> Contatti</Link></li>
        </ul>

        <form className="mobile-search-form" onSubmit={handleSearch}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            placeholder="Cerca prodotti..."
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </form>
      </nav>
    </>
  )
}
