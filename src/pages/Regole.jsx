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

export default function Regole() {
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
            <i className="fa-solid fa-scale-balanced"></i>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >Regole di Utilizzo</motion.h1>
          <motion.p
            className="legal-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >Le regole che disciplinano l'utilizzo dei servizi e dei prodotti offerti da School 4 Life.</motion.p>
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
            <div className="legal-card-icon"><i className="fa-solid fa-rotate-left"></i></div>
            <h2>Diritto di Recesso</h2>
            <p>I gettoni acquistati e i prodotti della cooperativa non sono soggetti a rimborso, salvo casi eccezionali valutati dal Dipartimento di Sostegno.</p>
            <ul className="legal-list">
              <li><i className="fa-solid fa-coins"></i><div><strong>Gettoni</strong><span>Non rimborsabili una volta acquistati. Possono essere utilizzati per qualsiasi prodotto in vetrina.</span></div></li>
              <li><i className="fa-solid fa-box-open"></i><div><strong>Prodotti</strong><span>In caso di prodotto difettoso, è possibile richiedere la sostituzione entro 7 giorni.</span></div></li>
            </ul>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
            <div className="legal-card-icon"><i className="fa-solid fa-users"></i></div>
            <h2>Interessati</h2>
            <p>Queste regole si applicano a:</p>
            <ul className="legal-list">
              <li><i className="fa-solid fa-user-tie"></i><div><strong>Donatori</strong><span>Coloro che contribuiscono economicamente al progetto.</span></div></li>
              <li><i className="fa-solid fa-people-group"></i><div><strong>Soci e Collaboratori</strong><span>Studenti e personale coinvolti nell'organizzazione.</span></div></li>
            </ul>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}>
            <div className="legal-card-icon"><i className="fa-solid fa-address-book"></i></div>
            <h2>Contatti e Trasparenza</h2>
            <p>Per qualsiasi richiesta riguardante le regole di utilizzo o la gestione dei fondi:</p>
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
