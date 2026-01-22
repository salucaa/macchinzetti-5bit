import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

export default function FAQs() {
  return (
    <>
      <main className="faq-section">
        <h1>Domande Frequenti (FAQS)</h1>
        <div className="faq-container">
          <div className="faq-item">
            <button className="faq-question">
              Cos'è la Machinzetti?
              <span className="toggle-icon">+</span>
            </button>
            <div className="faq-answer">
              <p>La Machinzetti è un distributore automatico innovativo dedicato esclusivamente al materiale scolastico
                necessario per le tue lezioni quotidiane.</p>
            </div>
          </div>
          <div className="faq-item">
            <button className="faq-question">
              Come posso acquistare i prodotti?
              <span className="toggle-icon">+</span>
            </button>
            <div className="faq-answer">
              <p>Il distributore funziona tramite le <strong>ManzettiCoin</strong>. Puoi ottenere il materiale che ti serve
                semplicemente inserendo il codice del prodotto e confermando il pagamento con la tua moneta virtuale.</p>
            </div>
          </div>
          <div className="faq-item">
            <button className="faq-question">
              Dove si trova il distributore?
              <span className="toggle-icon">+</span>
            </button>
            <div className="faq-answer">
              <p>La Machinzetti è situata al <strong>piano terra</strong> dell'istituto, in un'area facilmente accessibile a
                tutti gli studenti durante le pause.</p>
            </div>
          </div>
          <div className="faq-item">
            <button className="faq-question">
              Cosa faccio se il prodotto non viene erogato?
              <span className="toggle-icon">+</span>
            </button>
            <div className="faq-answer">
              <p>Se riscontri problemi tecnici, puoi contattarci immediatamente tramite la sezione <a
                href="conttataci.html">Contattaci</a> di questo sito o segnalarlo ai responsabili del progetto.</p>
            </div>
          </div>
        </div>
      </main>
      <footer>
        <div className="socials-container">
          <a data-social="PayPal" href="https://www.paypal.com/" style={{ ['--accent-color']: '#1e1ef6' }}>
            <img src={PaypalIcon} alt="PayPal" />
          </a>
          <a data-social="TikTok" href="https://www.tiktok.com/" style={{ ['--accent-color']: '#d62492' }}>
            <img src={TikTokIcon} alt="TikTok" />
          </a>
          <a
            data-social="Instagram"
            href="https://www.instagram.com/s4l_studiomatic?igsh=M3lrN3Nkb3Zibmk1"
            style={{ ['--accent-color']: '#9316bd' }}
          >
            <img src={InstagramIcon} alt="instagram" />
          </a>
        </div>
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/cookies">Cookie Policy</Link>
      </footer>
    </>
  )
}
