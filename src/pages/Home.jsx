import Volantino1 from '../../immagini/volantini/volantino1.jpg'
import Volantino2 from '../../immagini/volantini/volantino2.jpg'
import Volantino3 from '../../immagini/volantini/volantino3.jpg'
import Volantino4 from '../../immagini/volantini/volantino4.jpg'
import Volantino5 from '../../immagini/volantini/volantino5.jpg'
import Articolo4 from '../../immagini/articoli/articolo4.jpg'
import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <h1>School 4 Life</h1>
      <section className="slider-container">
        <div className="slider">
          <div className="slide-track">
            <div className="slide"><img src={Volantino1} alt="Volantino 1" /></div>
            <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
            <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
            <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
            <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
            <div className="slide"><img src={Articolo4} alt="Volantino 1" /></div>
            <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
            <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
            <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
            <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
          </div>
        </div>
      </section>
      <p>Paragrafo</p>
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
