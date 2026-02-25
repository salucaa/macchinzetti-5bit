import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '../components/Footer'
import { prodotti } from '../data/prodotti'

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

const initialForm = {
  nome: '',
  email: '',
  classe: '',
  richiestaProdotto: '',
  messaggio: '',
}

export default function Contatti() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState(null) // null | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Errore sconosciuto.')
      }

      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message)
    }
  }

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

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                className="form-status form-status--success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <i className="fa-solid fa-circle-check"></i>
                <div>
                  <strong>Messaggio inviato!</strong>
                  <p>Ti abbiamo inviato una conferma via email. Ti risponderemo il prima possibile.</p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                id="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}>
                  <label htmlFor="nome">Nome</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    placeholder="Il tuo nome"
                    value={form.nome}
                    onChange={handleChange}
                    required
                  />
                </motion.div>

                <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="esempio@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </motion.div>

                <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}>
                  <label htmlFor="classe">Classe</label>
                  <input
                    type="text"
                    id="classe"
                    name="classe"
                    placeholder="Es. 3B, 5A..."
                    value={form.classe}
                    onChange={handleChange}
                    required
                  />
                </motion.div>

                <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3}>
                  <label htmlFor="richiestaProdotto">Prodotto richiesto</label>
                  <select
                    id="richiestaProdotto"
                    name="richiestaProdotto"
                    value={form.richiestaProdotto}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Seleziona un prodotto</option>
                    {prodotti.map(p => (
                      <option
                        key={p.nome}
                        value={p.nome}
                        style={{ color: p.badge === 'disponibile' ? '#16a34a' : '#dc2626' }}
                      >
                        {p.nome} — {p.badgeText}
                      </option>
                    ))}
                  </select>
                </motion.div>

                <motion.div className="form-group" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={4}>
                  <label htmlFor="messaggio">Messaggio</label>
                  <textarea
                    id="messaggio"
                    name="messaggio"
                    rows="5"
                    placeholder="Come possiamo aiutarti?"
                    value={form.messaggio}
                    onChange={handleChange}
                    required
                  ></textarea>
                </motion.div>

                {status === 'error' && (
                  <div className="form-status form-status--error">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    <span>{errorMsg || "Errore durante l'invio. Riprova."}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  className="submit-btn"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <><i className="fa-solid fa-spinner fa-spin"></i> Invio in corso...</>
                  ) : (
                    'Invia Messaggio'
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
