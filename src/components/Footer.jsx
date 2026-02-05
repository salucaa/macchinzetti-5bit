import { Link } from 'react-router-dom'
import Logo2 from '../../immagini/navbar/logo2.png'

export default function Footer() {
  return (
    <footer>
      <div className="footer-main-content">
        <div className="footer-column footer-nav">
          <Link to="/contatti">Contatti</Link>
          <Link to="/chi-siamo">Chi siamo</Link>
          <Link to="/sostieni">Supportaci</Link>
          <Link to="/faqs">Domande frequenti</Link>
        </div>

        <div className="footer-column footer-branding">
          <Link to="/">
            <img src={Logo2} alt="Logo" className="footer-logo" />
          </Link>
          <p className="copyright">&copy; 2026 School4Life</p>
          <div className="legal-links">
            <Link to="/regole">Regole di Utilizzo</Link>
            <Link to="/privacy">Informativa Privacy</Link>
          </div>
        </div>

        <div className="footer-column footer-contact">
          <div className="contact-item">
            <span>Email: info@s4l.it</span>
            <i className="fa-solid fa-envelope"></i>
          </div>
          <div className="contact-item">
            <div className="school-info">
              <strong>ISITP Manzetti</strong><br />
              Classe 5A IT<br />
              A.S. 2025/2026
            </div>
            <i className="fa-solid fa-building"></i>
          </div>
        </div>
      </div>
    </footer>
  )
}
