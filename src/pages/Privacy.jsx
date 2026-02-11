import { motion } from 'framer-motion'
import Footer from '../components/Footer'

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Privacy() {
  return (
    <div className="page-wrapper">
      <main className="legal-section">
        <div className="legal-hero">
          <motion.div
            className="legal-icon-circle"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, ease: 'backOut' }}
          >
            <i className="fa-solid fa-shield-halved"></i>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >Privacy Policy</motion.h1>
          <motion.p
            className="legal-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >La presente informativa descrive come raccogliamo e utilizziamo i dati dei nostri donatori e soci.</motion.p>
        </div>

        <div className="legal-content">
          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
            <div className="legal-card-icon"><i className="fa-solid fa-hand-holding-heart"></i></div>
            <h2>Gestione delle Donazioni</h2>
            <div className="legal-highlight">
              <i className="fa-solid fa-circle-info"></i>
              <p>Tutte le donazioni effettuate a favore del progetto School 4 Life sono gestite direttamente dal <strong>Dipartimento di Sostegno</strong> dell'istituto, che ne garantisce la trasparenza e l'utilizzo esclusivo per finalità didattiche e inclusive.</p>
            </div>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
            <div className="legal-card-icon"><i className="fa-solid fa-users"></i></div>
            <h2>Interessati</h2>
            <p>Questa informativa riguarda i seguenti soggetti:</p>
            <ul className="legal-list">
              <li><i className="fa-solid fa-user-tie"></i><div><strong>Donatori</strong><span>Coloro che contribuiscono economicamente al progetto.</span></div></li>
              <li><i className="fa-solid fa-people-group"></i><div><strong>Soci e Collaboratori</strong><span>Studenti e personale coinvolti nell'organizzazione.</span></div></li>
            </ul>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
            <div className="legal-card-icon"><i className="fa-solid fa-bullseye"></i></div>
            <h2>Finalità del trattamento</h2>
            <p>I dati vengono raccolti esclusivamente per la gestione delle donazioni, l'emissione di eventuali ricevute e la comunicazione di attività istituzionali.</p>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}>
            <div className="legal-card-icon"><i className="fa-solid fa-address-book"></i></div>
            <h2>Contatti e Trasparenza</h2>
            <p>Per qualsiasi richiesta riguardante i tuoi dati o per informazioni sulla gestione dei fondi:</p>
            <div className="legal-contact-grid">
              <div className="legal-contact-item">
                <i className="fa-solid fa-location-dot"></i>
                <div><strong>Sede</strong><span>Via Festaz 27A, Aosta</span></div>
              </div>
              <div className="legal-contact-item">
                <i className="fa-solid fa-envelope"></i>
                <div><strong>Email</strong><span><a href="mailto:info@s4l.it">info@s4l.it</a></span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
