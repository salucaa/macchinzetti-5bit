import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Logo2 from '../../immagini/navbar/logo2.png'
// CORREZIONE QUI: Il nome del file deve corrispondere esattamente a quello nella cartella
import Logo2Blu from '../../immagini/navbar/logo2Blu.png' 

export default function Footer() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const checkTheme = () => {
      setIsDarkMode(document.body.classList.contains('darkmode'))
    }

    checkTheme() 
    window.addEventListener('themeChange', checkTheme)
    return () => window.removeEventListener('themeChange', checkTheme)
  }, [])

  return (
    <footer className="site-footer">
      <div className="footer-grid">

        {/* Colonna 1: Logo Dinamico */}
        <div className="footer-col footer-brand">
          <Link to="/">
            <img 
              src={isDarkMode ? Logo2 : Logo2Blu} 
              alt="School4Life" 
              className="footer-logo" 
            />
          </Link>
          <p className="footer-desc">
            La cooperativa scolastica dell'ISITP Manzetti. Cancelleria, igiene e gadget gestiti dagli studenti.
          </p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/s4l_studiomatic?igsh=b3pocHVmaGlhbDhm&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="mailto:school4lifes4l@gmail.com" aria-label="Email">
              <i className="fa-solid fa-envelope"></i>
            </a>
          </div>
        </div>

        {/* Colonna 2: Collegamenti rapidi */}
        <div className="footer-col">
          <h3 className="footer-heading">Collegamenti Rapidi</h3>
          <ul className="footer-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/chi-siamo">Chi Siamo</Link></li>
            <li><Link to="/vetrina">Vetrina</Link></li>
            <li><Link to="/sostieni">Sostieni</Link></li>
            <li><Link to="/contatti">Contatti</Link></li>
          </ul>
        </div>

        {/* Colonna 3: Categorie */}
        <div className="footer-col">
          <h3 className="footer-heading">Categorie</h3>
          <ul className="footer-list">
            <li><Link to="/vetrina">Cancelleria</Link></li>
            <li><Link to="/vetrina">Igiene</Link></li>
            <li><Link to="/vetrina">Elettronica</Link></li>
            <li><Link to="/vetrina">Gadget</Link></li>
          </ul>
        </div>

        {/* Colonna 4: Info */}
        <div className="footer-col">
          <h3 className="footer-heading">Info</h3>
          <p className="footer-info-text">
            <strong>ISITP Manzetti</strong><br />
            Classe 5B IT<br />
            A.S. 2025/2026
          </p>
          <a href="https://www.studio-matic.org" target="_blank" rel="noopener noreferrer" className="footer-partner-link">
            <i className="fa-solid fa-globe"></i> Classe 5A - studio-matic.org
          </a>
          <p className="footer-info-text">
            <i className="fa-solid fa-envelope"></i> school4lifes4l@gmail.com
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/cookies">Cookie Policy</Link>
          <Link to="/regole">Regole di Utilizzo</Link>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} School4Life. Tutti i diritti riservati.</p>
      </div>
    </footer>
  )
} 