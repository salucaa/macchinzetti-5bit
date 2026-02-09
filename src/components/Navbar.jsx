import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Logo2 from '../../immagini/navbar/logo2.png'
import SunIcon from '../../immagini/navbar/sole.svg'
import MoonIcon from '../../immagini/navbar/luna.svg'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const navRef = useRef(null)
  const [hamburgerOpen, setHamburgerOpen] = useState(false)
  const [searchText, setSearchText] = useState('')

  // Gestione classi Body e Scroll
  useEffect(() => {
    const body = document.body
    if (localStorage.getItem('theme') === 'dark') {
      body.classList.add('darkmode')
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

  // Funzione per chiudere il menu quando si clicca un link (mobile)
  const closeMenu = () => setHamburgerOpen(false)

  return (
    <>
      <div id="nav-trigger" onMouseEnter={() => navRef.current?.classList.remove('hidden')}></div>

      <nav id="myNavbar" className="navbar" ref={navRef}>
        <div className="nav-container">
<<<<<<< HEAD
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
=======
          
          {/* --- LATO SINISTRO --- */}
          <div className="nav-left">
            
            {/* 1. HAMBURGER (Visibile SOLO su Mobile) */}
            <button className="hambourger_menu" onClick={() => setHamburgerOpen(!hamburgerOpen)}>
              <i className={`fa-solid ${hamburgerOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>

            {/* 2. LINK DI NAVIGAZIONE (Visibili su Desktop / Drawer su Mobile) */}
            <ul className={`nav-links ${hamburgerOpen ? 'mobile-active' : ''}`}>
              <li>
                <Link to="/vetrina" onClick={closeMenu}>
                  <i className="fa-solid fa-store"></i> <span>Vetrina</span>
                </Link>
              </li>
              <li>
                <Link to="/sostieni" onClick={closeMenu}>
                  <i className="fa-solid fa-heart"></i> <span>Sostieni</span>
                </Link>
              </li>
              <li>
                <Link to="/chi-siamo" onClick={closeMenu}>
                  <i className="fa-solid fa-users"></i> <span>Chi Siamo</span>
                </Link>
              </li>
              <li>
                <Link to="/faqs" onClick={closeMenu}>
                  <i className="fa-solid fa-circle-question"></i> <span>FAQs</span>
                </Link>
              </li>
>>>>>>> 9935c61 (mega commit)
            </ul>
          </div>

          {/* --- CENTRO (Logo) --- */}
          <Link to="/" className="nav-logo">
            <img src={Logo2} alt="logo S4L" />
          </Link>

          {/* --- LATO DESTRO (Azioni) --- */}
          <div className="nav-right">
            {showSearch && (
              <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                <input className="input search-input" placeholder="Cerca..." type="text" />
                <button className="search-btn"><i className="fa-solid fa-magnifying-glass"></i></button>
              </form>
            )}
            
            <button id="theme-switch" onClick={toggleTheme}>
              <img src={SunIcon} alt="Light" className="icon-sun" />
              <img src={MoonIcon} alt="Dark" className="icon-moon" />
            </button>
          </div>

        </div>
      </nav>
    </>
  )
}