import Footer from '../components/Footer'

export default function Contatti() {
  return (
    <div className="page-wrapper">
      <main className="contact-section">
        <h1>Contattaci</h1>
        <p>Hai domande, suggerimenti o problemi tecnici? Siamo qui per aiutarti!</p>

        <div className="contact-grid">
          <a href="tel:+390165000000" className="contact-card">
            <i className="fa-solid fa-phone"></i>
            <h3>Telefono</h3>
            <p>+39 0165 000 000</p>
          </a>

          <a href="mailto:info@school4life.it" className="contact-card">
            <i className="fa-solid fa-envelope"></i>
            <h3>Email</h3>
            <p>info@school4life.it</p>
          </a>

          <a href="https://www.instagram.com/s4l_studiomatic" target="_blank" rel="noopener noreferrer" className="contact-card">
            <i className="fa-brands fa-instagram"></i>
            <h3>Instagram</h3>
            <p>@s4l_studiomatic</p>
          </a>
        </div>

        <div className="form-container">
          <h3>Inviaci un messaggio</h3>
          <form id="contact-form">
            <div className="form-group">
              <label htmlFor="nome">Nome</label>
              <input type="text" id="nome" name="nome" placeholder="Il tuo nome" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="esempio@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="messaggio">Messaggio</label>
              <textarea id="messaggio" name="messaggio" rows="5" placeholder="Come possiamo aiutarti?" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Invia Messaggio</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
