import { useState } from 'react'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'

const BASE_PAYPAL_URL = 'https://www.paypal.me/tuolink'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

const cardPop = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, delay: 0.2 + i * 0.1, type: 'spring', stiffness: 180, damping: 16 },
  }),
}

export default function Sostieni() {
  const [customAmount, setCustomAmount] = useState('')

  const customLink = customAmount > 0
    ? `${BASE_PAYPAL_URL}/${customAmount}`
    : BASE_PAYPAL_URL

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
            <i className="fa-solid fa-heart"></i>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >Supporta S4L - Studiomatic</motion.h1>
          <motion.p
            className="legal-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >Il tuo contributo ci aiuta a mantenere attive le macchinette e a inserire prodotti sempre nuovi.</motion.p>
        </div>

        <div className="legal-content">
          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
            <div className="legal-card-icon"><i className="fa-solid fa-hand-holding-heart"></i></div>
            <h2>Scegli quanto donare</h2>
            <div className="donation-grid">
              <motion.div className="donation-card" variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}>
                <h3>Caffè</h3>
                <p className="price">2.00€</p>
                <a href="https://www.paypal.me/tuolink/2" className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona ora</a>
              </motion.div>
              <motion.div className="donation-card featured" variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}>
                <h3>Supporto</h3>
                <p className="price">5.00€</p>
                <a href="https://www.paypal.me/tuolink/5" className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona ora</a>
              </motion.div>
              <motion.div className="donation-card" variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}>
                <h3>Sponsor</h3>
                <p className="price">10.00€</p>
                <a href="https://www.paypal.me/tuolink/10" className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona ora</a>
              </motion.div>
              <motion.div className="donation-card custom-amount" variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}>
                <h3>Libera</h3>
                <div className="custom-input-wrapper">
                  <input
                    type="number"
                    id="custom-price"
                    placeholder="0"
                    min="1"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                  />
                  <span>€</span>
                </div>
                <a href={customLink} className="nav-link-btn donor-btn" target="_blank" rel="noopener noreferrer">Dona</a>
              </motion.div>
            </div>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
            <div className="legal-card-icon"><i className="fa-solid fa-envelope"></i></div>
            <h2>Hai un'idea o vuoi donare altro?</h2>
            <form id="contact-form">
              <div className="form-group">
                <label htmlFor="email">La tua Email</label>
                <input type="email" id="email" name="email" placeholder="esempio@email.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="messaggio">Cosa vorresti vedere nelle macchinette?</label>
                <textarea id="messaggio" name="messaggio" rows="4" placeholder="Scrivi qui..."></textarea>
              </div>
              <button type="submit" className="submit-btn">Invia Suggerimento</button>
            </form>
          </motion.div>

          <motion.div className="legal-card" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
            <div className="legal-card-icon"><i className="fa-solid fa-shield-heart"></i></div>
            <h2>Trasparenza e Sostegno</h2>
            <p>
              Tutte le donazioni raccolte sono gestite direttamente dal <strong>Dipartimento di Sostegno</strong> dell'ISITP Manzetti.
              I fondi vengono utilizzati esclusivamente per l'acquisto di materiale scolastico e per promuovere l'inclusione all'interno della nostra scuola.
            </p>
            <div className="legal-update-badge">
              <i className="fa-solid fa-check-circle"></i>
              Gestione fondi verificata dall'istituto
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
