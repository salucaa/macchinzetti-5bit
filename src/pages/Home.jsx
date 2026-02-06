import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroBg from '../../immagini/volantini/volantino4.jpg'
import Volantino1 from '../../immagini/volantini/volantino1.jpg'
import Volantino2 from '../../immagini/volantini/volantino2.jpg'
import Volantino3 from '../../immagini/volantini/volantino3.jpg'
import Volantino4 from '../../immagini/volantini/volantino4.jpg'
import Volantino5 from '../../immagini/volantini/volantino5.jpg'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-bg" style={{ backgroundImage: `url(${HeroBg})` }}></div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <motion.span
              className="hero-badge"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="hero-badge-dot"></span> Cooperativa Scolastica dal 2025
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              Un distributore nato da<br />
              <span className="hero-accent">creatività</span>,<br />
              impegno e passione
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Cancelleria, igiene e gadget a portata di mano, gestiti dagli studenti con dedizione
            </motion.p>
            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <Link to="/vetrina" className="btn-primary">Scopri i Prodotti <i className="fa-solid fa-arrow-right"></i></Link>
              <Link to="/chi-siamo" className="btn-outline">Chi Siamo</Link>
            </motion.div>
            <motion.div
              className="hero-features"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="hero-feature">
                <i className="fa-solid fa-users"></i>
                <span>Gestito da studenti</span>
              </div>
              <div className="hero-feature">
                <i className="fa-solid fa-coins"></i>
                <span>Prezzi accessibili</span>
              </div>
              <div className="hero-feature">
                <i className="fa-solid fa-medal"></i>
                <span>Qualità garantita</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="stats-strip">
          <div className="stat-item">
            <span className="stat-number">9+</span>
            <span className="stat-label">Prodotti</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">2</span>
            <span className="stat-label">Anni di attività</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">25+</span>
            <span className="stat-label">Studenti coinvolti</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">5B</span>
            <span className="stat-label">Classe IT</span>
          </div>
        </section>

        <section className="home-section">
          <div className="section-header">
            <span className="section-tag">Come funziona</span>
            <h2 className="section-title">Tutto ciò che ti serve, in un unico posto</h2>
            <p className="section-desc">Il distributore automatico della scuola, gestito interamente dagli studenti della cooperativa School 4 Life</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fa-solid fa-pen-ruler"></i>
              </div>
              <h3>Cancelleria</h3>
              <p>Penne, matite, gomme e fogli protocollo sempre disponibili quando ne hai bisogno.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <h3>Piano Terra</h3>
              <p>Trovi la macchinetta nella caffetteria del piano terra, comoda e accessibile a tutti.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fa-solid fa-coins"></i>
              </div>
              <h3>Gettoni</h3>
              <p>Acquista i gettoni dagli studenti responsabili e usali per i tuoi acquisti alla macchinetta.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fa-solid fa-heart"></i>
              </div>
              <h3>Sostieni il progetto</h3>
              <p>Ogni acquisto sostiene la cooperativa scolastica e i progetti futuri della classe.</p>
            </div>
          </div>
        </section>

        <section className="home-section slider-section">
          <div className="section-header">
            <span className="section-tag">La nostra storia</span>
            <h2 className="section-title">I nostri volantini</h2>
          </div>
          <div className="slider">
            <div className="slide-track">
              <div className="slide"><img src={Volantino1} alt="Volantino 1" /></div>
              <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
              <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
              <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
              <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
              <div className="slide"><img src={Volantino1} alt="Volantino 1" /></div>
              <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
              <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
              <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
              <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
            </div>
          </div>
        </section>

        <section className="home-cta-banner">
          <div className="cta-banner-content">
            <h2>Pronto a scoprire i nostri prodotti?</h2>
            <p>Dai un'occhiata alla vetrina e trova tutto ciò di cui hai bisogno per la scuola.</p>
            <Link to="/vetrina" className="btn-primary">Vai alla Vetrina <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
