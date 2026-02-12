import { motion } from 'framer-motion'
import Footer from '../components/Footer'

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
    transition: { duration: 0.45, delay: 0.15 + i * 0.12, type: 'spring', stiffness: 180, damping: 16 },
  }),
}

export default function Contatti() {
  return (
    <div className="page-wrapper">
      <main className="contact-section">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >Contattaci</motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >Hai domande, suggerimenti o problemi tecnici? Siamo qui per aiutarti!</motion.p>

        <div className="contact-grid">
          <motion.a href="tel:+393921400064" className="contact-card"
            variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}
            whileHover={{ y: -8, boxShadow: '0 12px 30px rgba(0,113,255,0.15)', transition: { duration: 0.2 } }}>
            <i className="fa-solid fa-phone"></i>
            <h3>Telefono</h3>
            <p>+39 392 140 0064</p>
          </motion.a>

          <motion.a href="mailto:school4lifes4l@gmail.com" className="contact-card"
            variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            whileHover={{ y: -8, boxShadow: '0 12px 30px rgba(0,113,255,0.15)', transition: { duration: 0.2 } }}>
            <i className="fa-solid fa-envelope"></i>
            <h3>Email</h3>
            <p>school4lifes4l@gmail.com</p>
          </motion.a>

          <motion.a href="https://www.instagram.com/s4l_studiomatic" target="_blank" rel="noopener noreferrer" className="contact-card"
            variants={cardPop} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
            whileHover={{ y: -8, boxShadow: '0 12px 30px rgba(0,113,255,0.15)', transition: { duration: 0.2 } }}>
            <i className="fa-brands fa-instagram"></i>
            <h3>Instagram</h3>
            <p>@s4l_studiomatic</p>
          </motion.a>
        </div>

        <motion.div
          className="form-container"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
        >
          <h3>Inviaci un messaggio</h3>
          <form id="contact-form">
            <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
              <label htmlFor="nome">Nome</label>
              <input type="text" id="nome" name="nome" placeholder="Il tuo nome" required />
            </motion.div>
            <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="esempio@email.com" required />
            </motion.div>
            <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
              <label htmlFor="messaggio">Messaggio</label>
              <textarea id="messaggio" name="messaggio" rows="5" placeholder="Come possiamo aiutarti?" required></textarea>
            </motion.div>
            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >Invia Messaggio</motion.button>
          </form>
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
