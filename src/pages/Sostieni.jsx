import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

export default function Sostieni() {
  return (
    <>
      <h1>supportaci</h1>
      <main className="contact-section">
        <h1>Supporta S4L - Studiomatic</h1>
        <p>Il tuo contributo ci aiuta a mantenere attive le macchinette e a inserire prodotti sempre nuovi.</p>
        <div className="donation-grid">
          <div className="donation-card">
            <h3>Caffè</h3>
            <p className="price">2.00€</p>
            <a href="https://www.paypal.me/tuolink/2" className="nav-link-btn donor-btn">Dona ora</a>
          </div>
          <div className="donation-card featured">
            <h3>Supporto</h3>
            <p className="price">5.00€</p>
            <a href="https://www.paypal.me/tuolink/5" className="nav-link-btn donor-btn">Dona ora</a>
          </div>
          <div className="donation-card">
            <h3>Sponsor</h3>
            <p className="price">10.00€</p>
            <a href="https://www.paypal.me/tuolink/10" className="nav-link-btn donor-btn">Dona ora</a>
          </div>
          <div className="donation-card custom-amount">
            <h3>Libera</h3>
            <div className="custom-input-wrapper">
              <input type="number" id="custom-price" placeholder="0" min="1" />
              <span>€</span>
            </div>
            <a href="https://www.paypal.me/tuolink" id="custom-donor-link" className="nav-link-btn donor-btn" target="_blank">Dona</a>
          </div>
        </div>
        <hr className="separator" />
        <h3>Hai un'idea o vuoi donare altro?</h3>
        <form action="../code/action_page.php" method="POST" id="contact-form">
          <div className="form-group">
            <label htmlFor="email">La tua Email</label>
            <input type="email" id="email" name="email" placeholder="esempio@email.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="messaggio">Cosa vorresti vedere nelle macchinette?</label>
            <textarea id="messaggio" name="messaggio" rows="4" placeholder="Scrivi qui..."></textarea>
          </div>
          <button type="submit" className="submit-btn">Invia Suggerimento</button>
        </form>
      </main>
      <div className="contact-form-container"></div>
      <footer>
        <div className="socials-container">
          <a data-social="PayPal" href="https://www.paypal.com/" style={{ ['--accent-color']: '#0071ff' }}>
            <img src={PaypalIcon} alt="PayPal" />
          </a>
          <a data-social="TikTok" href="https://www.tiktok.com/" style={{ ['--accent-color']: '#00f2ea' }}>
            <img src={TikTokIcon} alt="TikTok" />
          </a>
          <a
            data-social="Instagram"
            href="https://www.instagram.com/s4l_studiomatic?igsh=M3lrN3Nkb3Zibmk1"
            style={{ ['--accent-color']: '#e1306c' }}
          >
            <img src={InstagramIcon} alt="Instagram" />
          </a>
        </div>
        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
        <p style={{ fontSize: '0.8rem', marginTop: '20px', opacity: 0.6 }}>© 2026 S4L Studiomatic. Tutti i diritti riservati.</p>
      </footer>
    </>
  )
}
