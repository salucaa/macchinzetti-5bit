import Footer from '../components/Footer'

export default function Cookies() {
  return (
    <div className="page-wrapper">
      <main className="legal-section">
        <h1>Cookie Policy</h1>

        <p>
          Questo sito utilizza cookie per migliorare l'esperienza di navigazione
          degli utenti e per raccogliere informazioni sull'uso del sito.
        </p>

        <section>
          <h2>Cosa sono i cookie</h2>
          <p>
            I cookie sono piccoli file di testo che i siti visitati inviano al
            dispositivo dell'utente, dove vengono memorizzati per poi essere
            ritrasmessi agli stessi siti alla visita successiva.
          </p>
        </section>

        <section>
          <h2>Tipologie di cookie utilizzati</h2>

          <h3>Cookie tecnici</h3>
          <p>
            Questo sito utilizza cookie tecnici necessari al corretto funzionamento
            delle pagine e alla navigazione. Questi cookie non richiedono il consenso
            dell'utente.
          </p>

          <h3>Cookie di terze parti</h3>
          <p>
            Questo sito potrebbe utilizzare servizi di terze parti (ad esempio mappe,
            video o statistiche) che possono installare cookie sul dispositivo
            dell'utente.
          </p>
        </section>

        <section>
          <h2>Gestione dei cookie</h2>
          <p>
            L'utente può decidere se accettare o meno i cookie direttamente dal proprio
            browser. La disabilitazione dei cookie potrebbe compromettere alcune
            funzionalità del sito.
          </p>

          <ul>
            <li><strong>Chrome:</strong> Impostazioni → Privacy e sicurezza</li>
            <li><strong>Firefox:</strong> Impostazioni → Privacy e sicurezza</li>
            <li><strong>Safari:</strong> Preferenze → Privacy</li>
            <li><strong>Edge:</strong> Impostazioni → Cookie e autorizzazioni sito</li>
          </ul>
        </section>

        <section>
          <h2>Modifiche a questa Cookie Policy</h2>
          <p>
            Il titolare del sito si riserva il diritto di modificare la presente Cookie
            Policy in qualunque momento.
          </p>

          <p>
            Ultimo aggiornamento: <strong>Gennaio 2026</strong>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
