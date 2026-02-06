import { useState } from 'react'
import Footer from '../components/Footer'

const BASE_PAYPAL_URL = 'https://www.paypal.me/tuolink'

export default function Sostieni() {
  const [customAmount, setCustomAmount] = useState('')

  const customLink = customAmount > 0
    ? `${BASE_PAYPAL_URL}/${customAmount}`
    : BASE_PAYPAL_URL

  return (
    <div className="page-wrapper">
      <main className="contact-section">
        <h1>Supporta S4L - Studiomatic</h1>
        <p>Il tuo contributo ci aiuta a mantenere attive le macchinette e a inserire prodotti sempre nuovi.</p>

        <div className="donation-grid">
          <div className="donation-card">
            <h3>Caffè</h3>
            <p className="price">2.00€</p>
            <a href="https://www.paypal.me/tuolink/2" className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona ora</a>
          </div>
          <div className="donation-card featured">
            <h3>Supporto</h3>
            <p className="price">5.00€</p>
            <a href="https://www.paypal.me/tuolink/5" className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona ora</a>
          </div>
          <div className="donation-card">
            <h3>Sponsor</h3>
            <p className="price">10.00€</p>
            <a href="https://www.paypal.me/tuolink/10" className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona ora</a>
          </div>
          <div className="donation-card custom-amount">
            <h3>Libera</h3>
            <div className="custom-input-wrapper">
              <input
                type="number"
                id="custom-price"
                placeholder="0"
                min="1"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
              />
              <span>€</span>
            </div>
            <a href={customLink} className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona</a>
          </div>
        </div>

        <hr className="separator" />

        <h3>Hai un'idea o vuoi donare altro?</h3>
        <form id="contact-form">
          <div className="form-group">
            <label htmlFor="email">La tua Email</label>
            <input type="email" id="email" name="email" placeholder="esempio@email.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="messaggio">Cosa vorresti vedere nelle macchinette?</label>
            <textarea id="messaggio" name="messaggio" rows="4" placeholder="Scrivi qui..."></textarea>
          </div>
          <button type="submit" className="submit-btn">Invia Suggerimento</button>

          <div className="info-banner" style={{ backgroundColor: 'var(--card-bg)', borderLeft: '5px solid #1e1ef6', padding: '20px', margin: '20px 0', borderRadius: '8px', textAlign: 'left' }}>
            <h4 style={{ marginTop: 0, color: 'var(--accent-color)' }}><i className="fa-solid fa-shield-heart"></i> Trasparenza e Sostegno</h4>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Tutte le donazioni raccolte sono gestite direttamente dal <strong>Dipartimento di Sostegno</strong> dell'ISITP Manzetti.
              I fondi vengono utilizzati esclusivamente per l'acquisto di materiale scolastico e per promuovere l'inclusione all'interno della nostra scuola.
            </p>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
