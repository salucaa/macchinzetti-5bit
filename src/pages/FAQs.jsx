import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '../components/Footer'

const faqData = [
  {
    domanda: "Cos'è la Machinzetti?",
    risposta: "La Machinzetti è un distributore automatico innovativo dedicato esclusivamente al materiale scolastico necessario per le tue lezioni quotidiane.",
    icon: 'fa-circle-question',
  },
  {
    domanda: "Come posso acquistare i prodotti?",
    risposta: <>Il distributore funziona tramite le <strong>ManzettiCoin</strong>. Puoi ottenere il materiale che ti serve semplicemente inserendo il codice del prodotto e confermando il pagamento con la tua moneta virtuale.</>,
    icon: 'fa-cart-shopping',
  },
  {
    domanda: "Dove si trova il distributore?",
    risposta: <>La Machinzetti è situata al <strong>piano terra</strong> dell'istituto, in un'area facilmente accessibile a tutti gli studenti durante le pause.</>,
    icon: 'fa-location-dot',
  },
  {
    domanda: "Cosa faccio se il prodotto non viene erogato?",
    risposta: <>Se riscontri problemi tecnici, puoi contattarci immediatamente tramite la sezione <Link to="/contatti">Contatti</Link> di questo sito o segnalarlo ai responsabili del progetto.</>,
    icon: 'fa-triangle-exclamation',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
  }),
}

const answerVariant = {
  collapsed: { height: 0, opacity: 0, marginTop: 0 },
  expanded: { height: 'auto', opacity: 1, marginTop: 10, transition: { duration: 0.35, ease: 'easeOut' } },
}

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(null)

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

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
            <i className="fa-solid fa-circle-question"></i>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >Domande Frequenti</motion.h1>
          <motion.p
            className="legal-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >Tutto quello che devi sapere sulla Machinzetti e su come funziona.</motion.p>
        </div>

        <div className="legal-content">
          {faqData.map((faq, i) => (
            <motion.div
              className={`legal-card faq-item${activeIndex === i ? ' active' : ''}`}
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <button className="faq-question" onClick={() => toggleFaq(i)}>
                <span className="faq-question-text">
                  <i className={`fa-solid ${faq.icon} faq-icon`}></i>
                  {faq.domanda}
                </span>
                <motion.span
                  className="toggle-icon"
                  animate={{ rotate: activeIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                >+</motion.span>
              </button>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    className="faq-answer"
                    variants={answerVariant}
                    initial="collapsed"
                    animate="expanded"
                    exit="collapsed"
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{faq.risposta}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
