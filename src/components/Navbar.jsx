import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo2 from '../../immagini/navbar/logo2.png'
import SunIcon from '../../immagini/navbar/sole.svg'
import MoonIcon from '../../immagini/navbar/luna.svg'

export default function Navbar() {
  const navigate = useNavigate()
  const navRef = useRef(null)
  const [hamburgerOpen, setHamburgerOpen] = useState(false)
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('darkmode')
    }

    const onScroll = () => {
      if (!navRef.current) return
      if (window.scrollY > 100) {
        navRef.current.classList.add('hidden')
      } else {
        navRef.current.classList.remove('hidden')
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

  const closeMenu = () => setHamburgerOpen(false)

  return (
    <>
      <div id="nav-trigger" onMouseEnter={() => navRef.current?.classList.remove('hidden')}></div>

      <nav id="myNavbar" className="navbar" ref={navRef}>
        <div className="nav-container">

          {/* SINISTRA: Logo */}
          <Link to="/" className="nav-logo">
            <img src={Logo2} alt="logo S4L" />
          </Link>

          {/* CENTRO: Barra di ricerca */}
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

          {/* DESTRA: Link + Tema */}
          <div className="nav-right">
            {/* Hamburger (solo mobile) */}
            <button className="hambourger_menu" onClick={() => setHamburgerOpen(!hamburgerOpen)}>
              <i className={`fa-solid ${hamburgerOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>

            <ul className={`nav-links${hamburgerOpen ? ' mobile-active' : ''}`}>
              <li><Link to="/vetrina" className="nav-link" onClick={closeMenu}><i className="fa-solid fa-store"></i> Vetrina</Link></li>
              <li><Link to="/sostieni" className="nav-link" onClick={closeMenu}><i className="fa-solid fa-heart"></i> Sostieni</Link></li>
              <li><Link to="/chi-siamo" className="nav-link" onClick={closeMenu}><i className="fa-solid fa-users"></i> Chi Siamo</Link></li>
              <li><Link to="/faqs" className="nav-link" onClick={closeMenu}><i className="fa-solid fa-circle-question"></i> FAQS</Link></li>
            </ul>

            <button id="theme-switch" onClick={toggleTheme}>
              <img src={SunIcon} alt="Light" className="icon-sun" />
              <img src={MoonIcon} alt="Light" className="icon-moon" />
            </button>
          </div>

        </div>
      </nav>
    </>
  )
}
