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
        <header>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >Informativa sulla Privacy</motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >La presente informativa descrive come raccogliamo e utilizziamo i dati dei nostri donatori e soci.</motion.p>
        </header>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
          <h2>Gestione delle Donazioni</h2>
          <div className="highlight-box" style={{ backgroundColor: 'var(--card-bg)', padding: '15px', borderLeft: '5px solid var(--accent-color)', margin: '20px 0' }}>
            <p><strong>Nota importante:</strong> Tutte le donazioni effettuate a favore del progetto School 4 Life sono gestite direttamente dal <strong>Dipartimento di Sostegno</strong> dell'istituto, che ne garantisce la trasparenza e l'utilizzo esclusivo per finalità didattiche e inclusive.</p>
          </div>
        </motion.section>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
          <h2>Interessati</h2>
          <p>Questa informativa riguarda i seguenti soggetti:</p>
          <ul>
            <li><strong>Donatori:</strong> Coloro che contribuiscono economicamente al progetto.</li>
            <li><strong>Soci e Collaboratori:</strong> Studenti e personale coinvolti nell'organizzazione.</li>
          </ul>
        </motion.section>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
          <h2>Finalità del trattamento</h2>
          <p>I dati vengono raccolti esclusivamente per la gestione delle donazioni, l'emissione di eventuali ricevute e la comunicazione di attività istituzionali.</p>
        </motion.section>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}>
          <h2>Contatti e Trasparenza</h2>
          <p>Per qualsiasi richiesta riguardante i tuoi dati o per informazioni sulla gestione dei fondi, puoi contattare il Dipartimento:</p>
          <ul className="contact-list" style={{ listStyle: 'none', padding: 0 }}>
            <li><i className="fa-solid fa-location-dot"></i> <strong>Sede:</strong> Via Festaz 27A, Aosta</li>
            <li><i className="fa-solid fa-envelope"></i> <strong>Email:</strong> <a href="mailto:info@s4l.it">info@s4l.it</a></li>
          </ul>
        </motion.section>
      </main>
      <Footer />
    </div>
  )
}
