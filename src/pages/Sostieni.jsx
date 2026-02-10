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
      <main className="contact-section">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >Supporta S4L - Studiomatic</motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >Il tuo contributo ci aiuta a mantenere attive le macchinette e a inserire prodotti sempre nuovi.</motion.p>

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

        <motion.hr
          className="separator"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ transformOrigin: 'left' }}
        />

        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >Hai un'idea o vuoi donare altro?</motion.h3>
        <motion.form
          id="contact-form"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
        >
          <div className="form-group">
            <label htmlFor="email">La tua Email</label>
            <input type="email" id="email" name="email" placeholder="esempio@email.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="messaggio">Cosa vorresti vedere nelle macchinette?</label>
            <textarea id="messaggio" name="messaggio" rows="4" placeholder="Scrivi qui..."></textarea>
          </div>
          <button type="submit" className="submit-btn">Invia Suggerimento</button>

          <motion.div
            className="info-banner"
            style={{ backgroundColor: 'var(--card-bg)', borderLeft: '5px solid #1e1ef6', padding: '20px', margin: '20px 0', borderRadius: '8px', textAlign: 'left' }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 style={{ marginTop: 0, color: 'var(--accent-color)' }}><i className="fa-solid fa-shield-heart"></i> Trasparenza e Sostegno</h4>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              Tutte le donazioni raccolte sono gestite direttamente dal <strong>Dipartimento di Sostegno</strong> dell'ISITP Manzetti.
              I fondi vengono utilizzati esclusivamente per l'acquisto di materiale scolastico e per promuovere l'inclusione all'interno della nostra scuola.
            </p>
          </motion.div>
        </motion.form>
      </main>
      <Footer />
    </div>
  )
}
