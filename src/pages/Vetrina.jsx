<<<<<<< HEAD
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Articolo1 from '../../immagini/articolo1.jpeg'
import Articolo2 from '../../immagini/articolo2.jpeg'
import Articolo3 from '../../immagini/articolo3.jpeg'
import Articolo4 from '../../immagini/articolo4.jpeg'
import Articolo5 from '../../immagini/articolo5.jpeg'
import Articolo6 from '../../immagini/articolo6.jpeg'
=======
import { useState } from 'react'
import Articolo1 from '../../immagini/articoli/cartoncinoWeb.jpeg' // Corretto
import Articolo2 from '../../immagini/articoli/articolo1.jpeg' // Cambiato da .jpg a .jpeg
import Articolo3 from '../../immagini/articoli/articolo2.jpeg' // Corretto
import Articolo4 from '../../immagini/articoli/articolo1.jpeg' // Corretto (esiste anche .jpg, ma .jpeg è più sicuro)
import Articolo5 from '../../immagini/articoli/articolo5.jpeg' // Corretto
import Articolo6 from '../../immagini/articoli/articolo6.jpeg' // Corretto
>>>>>>> 9935c61 (mega commit)
import Footer from '../components/Footer'
const prodotti = [
  { nome: 'Penna', categoria: 'Cancelleria', prezzo: '€ 24,99', img: Articolo1, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Gomma', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo1, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Chiavetta USB', categoria: 'Elettronica', prezzo: '€ 15,00', img: Articolo5, badge: 'pochi-rimasti', badgeText: 'Pochi rimasti' },
  { nome: 'Matita', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo3, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Fazzoletti', categoria: 'Igiene', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Protocollo Righe / Quadretti', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo6, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Bianchetto', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Palle Antistress', categoria: 'Gadget', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Pennarello', categoria: 'Gadget', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
]

export default function Vetrina() {
  const [searchParams] = useSearchParams()
  const [searchText, setSearchText] = useState(searchParams.get('q') || '')
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setSearchText(q)
  }, [searchParams])

  const filtered = prodotti.filter(p => {
    const s = searchText.toLowerCase().trim()
    if (!s) return true
    return p.nome.toLowerCase().includes(s) || p.categoria.toLowerCase().includes(s)
  })

  return (
    <div className="page-wrapper">
      <main>
        <h1>Vetrina</h1>

        <div className="view-controls" style={{ textAlign: 'center', margin: '20px' }}>
          <button
            id="btn-grid"
            className={viewMode === 'grid' ? 'active' : ''}
            onClick={() => setViewMode('grid')}
          >
            Vista Griglia (4x4)
          </button>
          <button
            id="btn-list"
            className={viewMode === 'list' ? 'active' : ''}
            onClick={() => setViewMode('list')}
          >
            Vista Lista (Verticale)
          </button>
        </div>

        <div className={`grid-container${viewMode === 'list' ? ' list-view' : ''}`}>
          {filtered.map((p, i) => (
            <div className="card" key={i}>
              <span className={`badge ${p.badge}`}>{p.badgeText}</span>
              <img src={p.img} alt={p.nome} className="card-img" />
              <h3 className="card-title">{p.nome}</h3>
              <p>Categoria: {p.categoria}</p>
              <p className="card-price">{p.prezzo}</p>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '50px', color: 'var(--secondary-text)' }}>
            <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '3rem', marginBottom: '20px', color: 'var(--accent-color)' }}></i>
            <p>Ops! Non abbiamo trovato nessun prodotto corrispondente alla tua ricerca.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
