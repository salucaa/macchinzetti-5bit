import Footer from '../components/Footer'

export default function ChiSiamo() {
  return (
    <div className="page-wrapper">
      <main>
        <h1>L'organizzazione</h1>

        <section className="infographic-grid-container">
          <div className="grid-item item-dir">
            <div className="info-content-box">
              <h4>Direzione</h4>
              <p>Hervé Lillaz (Pres.), Lorenzo Baleani (Vice)</p>
            </div>
            <div className="info-icon-wrapper"><i className="fa-solid fa-user-tie"></i></div>
            <div className="connector-line vertical"></div>
          </div>

          <div className="grid-item item-web">
            <div className="info-content-box">
              <h4>Web Development</h4>
              <p>J. Alejandro Ramos, Andrea Luca, Samuele Viviano</p>
            </div>
            <div className="info-icon-wrapper"><i className="fa-solid fa-code"></i></div>
            <div className="connector-line"></div>
          </div>

          <div className="main-node-center">
            <div className="main-node">
              <h2>S4L</h2>
              <p>L'ORGANIZZAZIONE</p>
            </div>
          </div>

          <div className="grid-item item-mkt">
            <div className="connector-line"></div>
            <div className="info-icon-wrapper"><i className="fa-solid fa-bullhorn"></i></div>
            <div className="info-content-box">
              <h4>Marketing</h4>
              <p>G. Pierucci, H. Lillaz, A. Franchi, O. Mouthaj</p>
            </div>
          </div>

          <div className="grid-item item-eco">
            <div className="info-content-box">
              <h4>Economia</h4>
              <p>O. Mouthaj, L. Baleani, Y. Quendoz, C. Menegazzi</p>
            </div>
            <div className="info-icon-wrapper"><i className="fa-solid fa-chart-line"></i></div>
            <div className="connector-line"></div>
          </div>

          <div className="grid-item item-log">
            <div className="connector-line"></div>
            <div className="info-icon-wrapper"><i className="fa-solid fa-truck-fast"></i></div>
            <div className="info-content-box">
              <h4>Logistica</h4>
              <p>Alex Franchi, Marta Raffa, Andrea Luca</p>
            </div>
          </div>

          <div className="grid-item item-design">
            <div className="connector-line vertical"></div>
            <div className="info-icon-wrapper"><i className="fa-solid fa-pen-nib"></i></div>
            <div className="info-content-box">
              <h4>Design</h4>
              <p>M. Raffa, D. Nicotera, M. Casella, C. Menegazzi</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
