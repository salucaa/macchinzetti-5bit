import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Logo2 from '../../immagini/navbar/logo2.png'
import SunIcon from '../../immagini/navbar/sole.svg'
import MoonIcon from '../../immagini/navbar/luna.svg'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const navRef = useRef(null)
  const topActionsRef = useRef(null)
  const [hamburgerOpen, setHamburgerOpen] = useState(false)
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    const body = document.body
    const enableDark = () => {
      body.classList.add('darkmode')
      localStorage.setItem('theme', 'dark')
    }
    const disableDark = () => {
      body.classList.remove('darkmode')
      localStorage.setItem('theme', 'light')
    }
    if (localStorage.getItem('theme') === 'dark') enableDark()
    const onScroll = () => {
      const navbar = navRef.current
      const top = topActionsRef.current
      if (!navbar || !top) return
      if (window.scrollY > 100) {
        navbar.classList.add('hidden')
        top.classList.add('hidden')
      } else {
        navbar.classList.remove('hidden')
        top.classList.remove('hidden')
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const body = document.body
    if (body.classList.contains('darkmode')) {
      body.classList.remove('darkmode')
      localStorage.setItem('theme', 'light')
    } else {
      body.classList.add('darkmode')
      localStorage.setItem('theme', 'dark')
    }
  }

  const onTriggerEnter = () => {
    const navbar = navRef.current
    const top = topActionsRef.current
    if (!navbar || !top) return
    navbar.classList.remove('hidden')
    top.classList.remove('hidden')
  }

  const onNavbarLeave = () => {
    const navbar = navRef.current
    const top = topActionsRef.current
    if (!navbar || !top) return
    if (window.pageYOffset > 100) {
      navbar.classList.add('hidden')
      top.classList.add('hidden')
    }
  }

  const toggleHamburger = () => {
    const navbar = navRef.current
    if (!navbar) return
    const open = !hamburgerOpen
    setHamburgerOpen(open)
    navbar.classList.toggle('responsive', open)
  }

  return (
    <>
      <div id="nav-trigger" onMouseEnter={onTriggerEnter}></div>
      <div className="top-actions" ref={topActionsRef}>
        <button id="theme-switch" onClick={toggleTheme}>
          <img src={SunIcon} alt="Tema chiaro" className="icon-sun" />
          <img src={MoonIcon} alt="Tema scuro" className="icon-moon" />
        </button>
      </div>
      <nav id="myNavbar" className="navbar" ref={navRef} onMouseEnter={onTriggerEnter} onMouseLeave={onNavbarLeave}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <img src={Logo2} alt="logo S4L" />
            <span className="logo-text"></span>
          </Link>
          <div className="nav-search">
            <form className="search-form" onSubmit={(e) => {
              e.preventDefault()
              if (searchText.trim()) {
                navigate(`/vetrina?q=${encodeURIComponent(searchText.trim())}`)
              }
            }}>
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input
                className="input search-input"
                placeholder="Cerca prodotti..."
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              {searchText && (
                <button className="reset" type="button" onClick={() => setSearchText('')}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </form>
          </div>
          <div className="nav-menu">
            <ul>
              <li><Link to="/vetrina" className="nav-link"><i className="fa-solid fa-store"></i>Vetrina</Link></li>
              <li><Link to="/sostieni" className="nav-link"><i className="fa-solid fa-heart"></i>Sostieni</Link></li>
              <li><Link to="/chi-siamo" className="nav-link"><i className="fa-solid fa-users"></i>Chi Siamo</Link></li>
              <li><Link to="/faqs" className="nav-link"><i className="fa-solid fa-circle-question"></i>FAQS</Link></li>
            </ul>
          </div>
          <button className="hambourger_menu" aria-label="Apri menu" onClick={toggleHamburger}>
            <i className={`fa-solid ${hamburgerOpen ? 'fa-xmark' : 'fa-bars-staggered'}`}></i>
          </button>
        </div>
      </nav>
    </>
  )
}
