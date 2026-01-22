import Articolo from '../../immagini/articolo.jpg'
import Articolo2 from '../../immagini/articolo2.jpeg'
import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

export default function Vetrina() {
  return (
    <>
      <h1>Vetrina</h1>
      <div className="grid-container">
        <div className="card">
          <span className="badge disponibile">Disponibile</span>
          <img src={Articolo} alt="penna" className="card-img" />
          <h3 className="card-title">penna</h3>
          <p>categoria: cancelleria</p>
          <p className="card-price">€ 24,99</p>
        </div>
        <div className="card">
          <span className="badge non-disponibile">Esaurito</span>
          <img src={Articolo2} alt="gomma" className="card-img" />
          <h3 className="card-title">gomma</h3>
          <p className="card-price">€ 5,00</p>
        </div>
        <div className="card">
          <span className="badge pochi-rimasti">Pochi rimasti</span>
          <img src={Articolo} alt="chiavetta" className="card-img" />
          <h3 className="card-title">chiavetta</h3>
          <p className="card-price">€ 15,00</p>
        </div>
        <div className="card">
          <span className="badge non-disponibile">Esaurito</span>
          <img src={Articolo2} alt="matita" className="card-img" />
          <p>categoria: cancelleria</p>
          <h3 className="card-title">matita</h3>
          <p className="card-price">€ 5,00</p>
        </div>
        <div className="card">
          <span className="badge non-disponibile">Esaurito</span>
          <img src={Articolo2} alt="fazzoletti" className="card-img" />
          <h3 className="card-title">fazzoletti</h3>
          <p className="card-price">€ 5,00</p>
        </div>
        <div className="card">
          <span className="badge non-disponibile">Esaurito</span>
          <img src={Articolo2} alt="gomma" className="card-img" />
          <p>categoria: cancelleria</p>
          <h3 className="card-title">protocollo righr / quadretti</h3>
          <p className="card-price">€ 5,00</p>
        </div>
      </div>
      <div id="no-results" style={{ display: 'none', textAlign: 'center', padding: '50px', color: 'var(--secondary-text)' }}>
        <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '3rem', marginBottom: '20px', color: 'var(--accent-color)' }}></i>
        <p>Ops! Non abbiamo trovato nessun prodotto corrispondente alla tua ricerca.</p>
      </div>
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
