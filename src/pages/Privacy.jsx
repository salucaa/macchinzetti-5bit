import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <>
      <header>
        <h1>Informativa sulla Privacy</h1>
        <p>La presente informativa descrive come raccogliamo e utilizziamo i dati dei nostri donatori e soci.</p>
      </header>
      <section>
        <h2>Interessati</h2>
        <p>Questa informativa riguarda i seguenti soggetti:</p>
        <ul>
          <li>Donatori</li>
          <li>Soci</li>
        </ul>
      </section>
      <section>
        <h2>Contatti</h2>
        <p>Per qualsiasi richiesta riguardante i tuoi dati personali, puoi contattarci:</p>
        <ul>
          <li>Indirizzo:via festaz 27A </li>
          <li>Email: <a href="mailto:info@s4l.it">info@s4l.it</a></li>
        </ul>
      </section>
      <footer>
        <div className="socials-container">
          <a data-social="PayPal" href="https://www.paypal.com/">
            <img src={PaypalIcon} alt="PayPal" />
          </a>
          <a data-social="TikTok" href="https://www.tiktok.com/">
            <img src={TikTokIcon} alt="TikTok" />
          </a>
          <a data-social="Instagram" href="https://www.instagram.com/s4l_studiomatic">
            <img src={InstagramIcon} alt="Instagram" />
          </a>
        </div>
        <div>
          <Link to="/privacy">Privacy Policy</Link> | <Link to="/cookies">Cookie Policy</Link>
        </div>
      </footer>
    </>
  )
}
