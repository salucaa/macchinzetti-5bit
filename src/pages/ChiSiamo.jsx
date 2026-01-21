import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

export default function ChiSiamo() {
  return (
    <>
      <main>
        <h1>L'organizzazione</h1>
        <div className="split-container">
          <div className="left-content">
            <section className="infographic-section">
              <div className="main-node-wrapper">
                <div className="main-node">
                  <h2>S4L</h2>
                  <p>L'ORGANIZZAZIONE</p>
                  <div className="node-dots">
                    <span className="dot" style={{ background: '#5c78d3' }}></span>
                    <span className="dot" style={{ background: '#4dbbc4' }}></span>
                    <span className="dot" style={{ background: '#9b59b6' }}></span>
                    <span className="dot" style={{ background: '#e91e63' }}></span>
                    <span className="dot" style={{ background: '#ff9800' }}></span>
                  </div>
                </div>
              </div>
              <div className="infographic-list">
                <div className="infographic-item item-web">
                  <div className="info-icon-wrapper"><i className="fa-solid fa-code"></i></div>
                  <div className="info-content-box">
                    <h4>Web Development</h4>
                    <p>Jorge Alejandro Ramos Ramos, Andrea Luca, Samuele Viviano</p>
                  </div>
                </div>
                <div className="infographic-item item-mkt">
                  <div className="info-icon-wrapper"><i className="fa-solid fa-bullhorn"></i></div>
                  <div className="info-content-box">
                    <h4>Marketing</h4>
                    <p>Gabriele Pierucci, Hervé Lillaz, Alex Franchi</p>
                  </div>
                </div>
                <div className="infographic-item item-eco">
                  <div className="info-icon-wrapper"><i className="fa-solid fa-chart-line"></i></div>
                  <div className="info-content-box">
                    <h4>Economia</h4>
                    <p>Oussama Mouthaj, Yannis Quendoz</p>
                  </div>
                </div>
                <div className="infographic-item item-dfis">
                  <div className="info-icon-wrapper"><i className="fa-solid fa-compass-drafting"></i></div>
                  <div className="info-content-box">
                    <h4>Design Fisico</h4>
                    <p>Marta Raffa, Davide Nicotera</p>
                  </div>
                </div>
                <div className="infographic-item item-ddig">
                  <div className="info-icon-wrapper"><i className="fa-solid fa-pen-nib"></i></div>
                  <div className="info-content-box">
                    <h4>Design Digitale</h4>
                    <p>Christian Menegazzi, Matteo Casella</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <div className="vertical-separator"></div>
          <div className="right-text-content">
            <div className="text-card">
              <h2>Chi Siamo</h2>
              <p>Benvenuti in <strong>School4Life (S4L)</strong>. La nostra organizzazione è suddivisa in team specializzati che collaborano per offrire le migliori soluzioni digitali e fisiche.</p>
              <p>Ogni membro porta competenze uniche per far crescere il progetto, garantendo un'integrazione fluida tra sviluppo tecnico e visione creativa.</p>
              <hr className="text-divider" />
              <h3>La nostra Mission</h3>
              <p>Lavoriamo costantemente per integrare tecnologia e design, garantendo un impatto positivo nel settore educativo e professionale attraverso l'innovazione continua.</p>
            </div>
          </div>
        </div>
      </main>
      <footer>
        <div className="socials-container">
          <a data-social="PayPal" href="#"><img src={PaypalIcon} alt="PayPal" /></a>
          <a data-social="TikTok" href="#"><img src={TikTokIcon} alt="TikTok" /></a>
          <a data-social="Instagram" href="#"><img src={InstagramIcon} alt="Instagram" /></a>
        </div>
        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/cookies">Cookie Policy</Link>
        </div>
      </footer>
    </>
  )
}
