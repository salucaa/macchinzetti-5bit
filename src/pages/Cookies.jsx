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

export default function Cookies() {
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
            <i className="fa-solid fa-cookie-bite"></i>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >Cookie Policy</motion.h1>
          <motion.p
            className="legal-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >Questo sito utilizza cookie per migliorare l'esperienza di navigazione e raccogliere informazioni sull'uso del sito.</motion.p>
        </div>

        <div className="legal-content">
          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
            <div className="legal-card-icon"><i className="fa-solid fa-cookie"></i></div>
            <h2>Cosa sono i cookie</h2>
            <p>I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell'utente, dove vengono memorizzati per poi essere ritrasmessi agli stessi siti alla visita successiva.</p>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
            <div className="legal-card-icon"><i className="fa-solid fa-layer-group"></i></div>
            <h2>Tipologie di cookie utilizzati</h2>
            <ul className="legal-list">
              <li>
                <i className="fa-solid fa-gear"></i>
                <div>
                  <strong>Cookie tecnici</strong>
                  <span>Necessari al corretto funzionamento delle pagine e alla navigazione. Non richiedono il consenso dell'utente.</span>
                </div>
              </li>
              <li>
                <i className="fa-solid fa-share-nodes"></i>
                <div>
                  <strong>Cookie di terze parti</strong>
                  <span>Servizi esterni (mappe, video o statistiche) che possono installare cookie sul dispositivo dell'utente.</span>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
            <div className="legal-card-icon"><i className="fa-solid fa-sliders"></i></div>
            <h2>Gestione dei cookie</h2>
            <p>Puoi decidere se accettare o meno i cookie dal tuo browser. La disabilitazione potrebbe compromettere alcune funzionalità del sito.</p>
            <div className="legal-browser-grid">
              <div className="legal-browser-item"><i className="fa-brands fa-chrome"></i><span>Chrome</span></div>
              <div className="legal-browser-item"><i className="fa-brands fa-firefox-browser"></i><span>Firefox</span></div>
              <div className="legal-browser-item"><i className="fa-brands fa-safari"></i><span>Safari</span></div>
              <div className="legal-browser-item"><i className="fa-brands fa-edge"></i><span>Edge</span></div>
            </div>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}>
            <div className="legal-card-icon"><i className="fa-solid fa-pen-to-square"></i></div>
            <h2>Modifiche a questa Cookie Policy</h2>
            <p>Il titolare del sito si riserva il diritto di modificare la presente Cookie Policy in qualunque momento.</p>
            <div className="legal-update-badge">
              <i className="fa-solid fa-calendar"></i>
              Ultimo aggiornamento: <strong>Febbraio 2026</strong>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
