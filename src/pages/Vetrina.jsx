import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

// Import immagini esistenti
import Articolo from '../../immagini/articoli/articolo.png'
import Articolo1 from '../../immagini/articoli/articolo1.jpeg'
import Articolo2 from '../../immagini/articoli/articolo2.png'
import Articolo3 from '../../immagini/articoli/articolo5.png'
import Articolo4 from '../../immagini/articoli/articolo4.jpeg'
import Articolo5 from '../../immagini/articoli/articolo5.png'
import Articolo6 from '../../immagini/articoli/articolo6.png'

// IMPORT DEL GETTONE (Assicurati che il file 'gettone.png' sia in questa cartella)
import GettoneImg from '../../immagini/articoli/gettone.png' 

import Footer from '../components/Footer'

const prodotti = [
  // Ho rimosso il gettone come prodotto in vendita se deve essere la valuta, 
  // oppure puoi lanpmsciarlo se si può comprare. Qui lascio i prodotti standard:
  { nome: 'Penna', categoria: 'Cancelleria', prezzo: '2', img: Articolo1, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Gomma', categoria: 'Cancelleria', prezzo: '2', img: Articolo4, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Chiavetta USB', categoria: 'Elettronica', prezzo: '10', img: Articolo5, badge: 'non-disponibile', badgeText: 'Non Disponibile' },
  { nome: 'Matita', categoria: 'Cancelleria', prezzo: '2', img: Articolo, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Fazzoletti', categoria: 'Igiene', prezzo: '1', img: Articolo2, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Fogli Protocollo Righe/Quadretti', categoria: 'Cancelleria', prezzo: '1', img: Articolo6, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Bianchetto', categoria: 'Cancelleria', prezzo: '3', img: Articolo2, badge: 'non-disponibile', badgeText: 'Non Disponibile' },
  { nome: 'Pennarello', categoria: 'Cancelleria', prezzo: '3', img: Articolo2, badge: 'disponibile', badgeText: 'Disponibile' },
  { nome: 'Post-It', categoria: 'Gadget', prezzo: '2', img: Articolo2, badge: 'disponibile', badgeText: 'Disponibile' },
]

const categorie = ['Tutte', ...new Set(prodotti.map(p => p.categoria))]
const maxPrezzo = Math.max(...prodotti.map(p => Number(p.prezzo)))

export default function Vetrina() {
  const [searchParams] = useSearchParams()
  const [searchText, setSearchText] = useState(searchParams.get('q') || '')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCategory, setSelectedCategory] = useState('Tutte')
  const [prezzoMax, setPrezzoMax] = useState(maxPrezzo)
  const [lightboxImg, setLightboxImg] = useState(null)

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setSearchText(q)
  }, [searchParams])

  const filtered = useMemo(() => {
    return prodotti.filter(p => {
      const s = searchText.toLowerCase().trim()
      const matchSearch = !s || p.nome.toLowerCase().includes(s) || p.categoria.toLowerCase().includes(s)
      const matchCategory = selectedCategory === 'Tutte' || p.categoria === selectedCategory
      const matchPrice = Number(p.prezzo) <= prezzoMax
      return matchSearch && matchCategory && matchPrice
    })
  }, [searchText, selectedCategory, prezzoMax])

  return (
    <div className="page-wrapper">
      <main>
        <h1>Vetrina</h1>

        <div className="filters-section">
          <div className="filter-group">
            <h4><i className="fa-solid fa-tags"></i> Categoria</h4>
            <div className="filter-chips">
              {categorie.map(cat => (
                <button
                  key={cat}
                  className={`filter-chip${selectedCategory === cat ? ' active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4><i className="fa-solid fa-coins"></i> Prezzo max: {prezzoMax} gettoni</h4>
            <div className="price-filter">
              <input
                type="range"
                min="0"
                max={maxPrezzo}
                value={prezzoMax}
                onChange={e => setPrezzoMax(Number(e.target.value))}
                className="price-slider"
              />
              <div className="price-labels">
                <span>0</span>
                <span>{maxPrezzo}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="view-controls" style={{ textAlign: 'center', margin: '20px' }}>
          <button
            id="btn-grid"
            className={viewMode === 'grid' ? 'active' : ''}
            onClick={() => setViewMode('grid')}
          >
            Vista Griglia
          </button>
          <button
            id="btn-list"
            className={viewMode === 'list' ? 'active' : ''}
            onClick={() => setViewMode('list')}
          >
            Vista Lista
          </button>
        </div>

        <div className={`grid-container${viewMode === 'list' ? ' list-view' : ''}`}>
          {filtered.map((p, i) => (
            <div
              className="card card-animate"
              key={p.nome}
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <span className={`badge ${p.badge}`}>{p.badgeText}</span>
              <img src={p.img} alt={p.nome} className="card-img card-img-clickable" loading="lazy" onClick={() => setLightboxImg(p.img)} />
              <div className="card-info">
                <h3 className="card-title">{p.nome}</h3>
                <span className="card-category"><i className="fa-solid fa-tag"></i> {p.categoria}</span>
                <div className="card-price">
                  <img src={GettoneImg} alt="Gettone" className="gettone-icon" />
                  <span>{p.prezzo}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '50px', color: 'var(--secondary-text)' }}>
            <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '3rem', marginBottom: '20px', display: 'block', color: 'var(--accent-color)' }}></i>
            <p>Ops! Non abbiamo trovato nessun prodotto corrispondente alla tua ricerca.</p>
          </div>
        )}
        {lightboxImg && (
          <div className="volantino-lightbox" onClick={() => setLightboxImg(null)}>
            <img src={lightboxImg} alt="Prodotto ingrandito" />
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}