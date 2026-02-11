import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroBg from '../../immagini/volantini/volantino4.jpg'
import Volantino1 from '../../immagini/articoli/cartoncinoWebBianco.png'
import Volantino2 from '../../immagini/volantini/volantino2.jpg'
import Volantino3 from '../../immagini/volantini/volantino3.jpg'
import Volantino4 from '../../immagini/volantini/volantino4.jpg'
import Volantino5 from '../../immagini/articoli/cartoncinoWeb.png'
import Footer from '../components/Footer'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const stats = [
  { icon: 'fa-box-open', number: '9+', label: 'Prodotti' },
  { icon: 'fa-calendar-check', number: '2', label: 'Anni di attività' },
  { icon: 'fa-user-group', number: '25+', label: 'Studenti coinvolti' },
  { icon: 'fa-school', number: '5B', label: 'Classe IT' },
]

const features = [
  { icon: 'fa-pen-ruler', title: 'Cancelleria', desc: 'Penne, matite, gomme e fogli protocollo sempre disponibili quando ne hai bisogno.' },
  { icon: 'fa-location-dot', title: 'Piano Terra', desc: 'Trovi la macchinetta nella caffetteria del piano terra, comoda e accessibile a tutti.' },
  { icon: 'fa-coins', title: 'Gettoni', desc: 'Acquista i gettoni dagli studenti responsabili e usali per i tuoi acquisti alla macchinetta.' },
  { icon: 'fa-heart', title: 'Sostieni il progetto', desc: 'Ogni acquisto sostiene la cooperativa scolastica e i progetti futuri della classe.' },
]

export default function Home() {
  return (
    <>
      <main>
        {/* === HERO === */}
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

        {/* === STATS === */}
        <section className="stats-strip">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-item"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <div className="stat-icon">
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </section>

        {/* === COME FUNZIONA === */}
        <section className="home-section">
          <div className="section-header">
            <motion.span
              className="section-tag"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >Come funziona</motion.span>
            <motion.h2
              className="section-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >Tutto ciò che ti serve, in un unico posto</motion.h2>
            <motion.p
              className="section-desc"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
            >Il distributore automatico della scuola, gestito interamente dagli studenti della cooperativa School 4 Life</motion.p>
          </div>

          <div className="features-grid">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                className="feature-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <div className="feature-icon-wrap">
                  <i className={`fa-solid ${feat.icon}`}></i>
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* === VOLANTINI === */}
        <section className="home-section slider-section">
          <div className="section-header">
            <motion.span
              className="section-tag"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >La nostra storia</motion.span>
            <motion.h2
              className="section-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >I nostri volantini</motion.h2>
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

        {/* === CTA === */}
        <section className="home-cta-banner">
          <div className="cta-banner-content">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >Pronto a scoprire i nostri prodotti?</motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
            >Dai un'occhiata alla vetrina e trova tutto ciò di cui hai bisogno per la scuola.</motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
            >
              <Link to="/vetrina" className="btn-primary">Vai alla Vetrina <i className="fa-solid fa-arrow-right"></i></Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
