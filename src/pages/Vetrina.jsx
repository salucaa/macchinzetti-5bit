import { useState } from 'react'
import Articolo from '../../immagini/articolo.jpg'
import Articolo2 from '../../immagini/articolo2.jpeg'
import Footer from '../components/Footer'

const prodotti = [
  { nome: 'Penna', categoria: 'Cancelleria', prezzo: '€ 24,99', img: Articolo, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Gomma', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Chiavetta USB', categoria: 'Elettronica', prezzo: '€ 15,00', img: Articolo, badge: 'pochi-rimasti', badgeText: 'Pochi rimasti' },
  { nome: 'Matita', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Fazzoletti', categoria: 'Igiene', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Protocollo Righe / Quadretti', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Bianchetto', categoria: 'Cancelleria', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Palle Antistress', categoria: 'Gadget', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
  { nome: 'Pennarello', categoria: 'Gadget', prezzo: '€ 5,00', img: Articolo2, badge: 'non-disponibile', badgeText: 'Esaurito' },
]

export default function Vetrina() {
  const [searchText, setSearchText] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  const filtered = prodotti.filter(p => {
    const s = searchText.toLowerCase().trim()
    if (!s) return true
    return p.nome.toLowerCase().includes(s) || p.categoria.toLowerCase().includes(s)
  })

  return (
    <>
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
    </>
  )
}
