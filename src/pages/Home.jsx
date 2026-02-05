import Volantino1 from '../../immagini/volantini/volantino1.jpg'
import Volantino2 from '../../immagini/volantini/volantino2.jpg'
import Volantino3 from '../../immagini/volantini/volantino3.jpg'
import Volantino4 from '../../immagini/volantini/volantino4.jpg'
import Volantino5 from '../../immagini/volantini/volantino5.jpg'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <h1>School 4 Life</h1>
          <p className="welcome-text">Benvenuto al sito ufficiale di School4Life!!</p>
        </section>

        <section className="slider-container">
          <div className="slider">
            <div className="slide-track">
              <div className="slide"><img src={Volantino1} alt="Volantino 1" /></div>
              <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
              <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
              <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
              <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
              <div className="slide"><img src={Volantino1} alt="Volantino 1" /></div>
              <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
              <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
              <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
              <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
            </div>
          </div>
        </section>

        <section className="content-grid">
          <article className="card main-card">
            <h2>La Macchinzetti è tornata!</h2>
            <p>Ora la tua cartella non sarà mai più vuota. Dopo 1 anno di standby, il distributore è di nuovo operativo con tutto ciò di cui hai bisogno.</p>
            <ul className="material-list">
              <li><i className="fa-solid fa-check"></i> Fogli protocollo</li>
              <li><i className="fa-solid fa-check"></i> Penne e Gomme</li>
              <li><i className="fa-solid fa-check"></i> Matite</li>
            </ul>
          </article>

          <div className="info-group">
            <article className="card info-card">
              <h3><i className="fa-solid fa-location-dot"></i> Dove si trova</h3>
              <p>Nella caffetteria del piano terra.</p>
            </article>

            <article className="card info-card">
              <h3><i className="fa-solid fa-coins"></i> Monete</h3>
              <p>Scopri come ottenere i gettoni per i tuoi acquisti.</p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
