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
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >Cookie Policy</motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Questo sito utilizza cookie per migliorare l'esperienza di navigazione
          degli utenti e per raccogliere informazioni sull'uso del sito.
        </motion.p>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
          <h2>Cosa sono i cookie</h2>
          <p>
            I cookie sono piccoli file di testo che i siti visitati inviano al
            dispositivo dell'utente, dove vengono memorizzati per poi essere
            ritrasmessi agli stessi siti alla visita successiva.
          </p>
        </motion.section>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
          <h2>Tipologie di cookie utilizzati</h2>

          <h3>Cookie tecnici</h3>
          <p>
            Questo sito utilizza cookie tecnici necessari al corretto funzionamento
            delle pagine e alla navigazione. Questi cookie non richiedono il consenso
            dell'utente.
          </p>

          <h3>Cookie di terze parti</h3>
          <p>
            Questo sito potrebbe utilizzare servizi di terze parti (ad esempio mappe,
            video o statistiche) che possono installare cookie sul dispositivo
            dell'utente.
          </p>
        </motion.section>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
          <h2>Gestione dei cookie</h2>
          <p>
            L'utente può decidere se accettare o meno i cookie direttamente dal proprio
            browser. La disabilitazione dei cookie potrebbe compromettere alcune
            funzionalità del sito.
          </p>

          <ul>
            <li><strong>Chrome:</strong> Impostazioni → Privacy e sicurezza</li>
            <li><strong>Firefox:</strong> Impostazioni → Privacy e sicurezza</li>
            <li><strong>Safari:</strong> Preferenze → Privacy</li>
            <li><strong>Edge:</strong> Impostazioni → Cookie e autorizzazioni sito</li>
          </ul>
        </motion.section>

        <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}>
          <h2>Modifiche a questa Cookie Policy</h2>
          <p>
            Il titolare del sito si riserva il diritto di modificare la presente Cookie
            Policy in qualunque momento.
          </p>

          <p>
            Ultimo aggiornamento: <strong>Gennaio 2026</strong>
          </p>
        </motion.section>
      </main>
      <Footer />
    </div>
  )
}
