import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const faqData = [
  {
    domanda: "Cos'è la Machinzetti?",
    risposta: "La Machinzetti è un distributore automatico innovativo dedicato esclusivamente al materiale scolastico necessario per le tue lezioni quotidiane."
  },
  {
    domanda: "Come posso acquistare i prodotti?",
    risposta: <>Il distributore funziona tramite le <strong>ManzettiCoin</strong>. Puoi ottenere il materiale che ti serve semplicemente inserendo il codice del prodotto e confermando il pagamento con la tua moneta virtuale.</>
  },
  {
    domanda: "Dove si trova il distributore?",
    risposta: <>La Machinzetti è situata al <strong>piano terra</strong> dell'istituto, in un'area facilmente accessibile a tutti gli studenti durante le pause.</>
  },
  {
    domanda: "Cosa faccio se il prodotto non viene erogato?",
    risposta: <>Se riscontri problemi tecnici, puoi contattarci immediatamente tramite la sezione <Link to="/contatti">Contatti</Link> di questo sito o segnalarlo ai responsabili del progetto.</>
  },
]

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(null)

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <div className="page-wrapper">
      <main className="faq-section">
        <h1>Domande Frequenti (FAQS)</h1>
        <div className="faq-container">
          {faqData.map((faq, i) => (
            <div className={`faq-item${activeIndex === i ? ' active' : ''}`} key={i}>
              <button className="faq-question" onClick={() => toggleFaq(i)}>
                {faq.domanda}
                <span className={`toggle-icon${activeIndex === i ? ' open' : ''}`}>+</span>
              </button>
              <div className="faq-answer">
                <p>{faq.risposta}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
