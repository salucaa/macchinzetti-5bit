import React from 'react';
import Footer from '../components/Footer';

export default function ChiSiamo() {
  const teams = [
    { id: '01', icon: 'fa-code', title: 'WEB DEVELOPMENT', members: 'J. Alejandro Ramos, Andrea Luca, Samuele Viviano' },
    { id: '02', icon: 'fa-bullhorn', title: 'MARKETING', members: 'G. Pierucci, H. Lillaz, A. Franchi' },
    { id: '03', icon: 'fa-chart-line', title: 'ECONOMIA', members: 'O. Mouthaj, Yannis Quendoz' },
    { id: '04', icon: 'fa-drafting-compass', title: 'DESIGN FISICO', members: 'Marta Raffa, Davide Nicotera' },
    { id: '05', icon: 'fa-pen-nib', title: 'DESIGN DIGITALE', members: 'C. Menegazzi, Matteo Casella' },
  ];

  return (
<<<<<<< HEAD
    <div className="page-wrapper">
      <main>
        <h1>L'organizzazione</h1>
=======
    <>
      <main className="org-page-container">
        <div className="split-layout">
          
          {/* SINISTRA: L'Organigramma Grafico */}
          <section className="graphic-side">
            <div className="sticky-wrapper">
              
              {/* Titolo decorativo lato grafico */}
              <div className="graphic-header">
                <h3>S4L</h3>
                <span>ORGANIZATION</span>
              </div>
>>>>>>> 9935c61 (mega commit)

              <div className="infographic-container">
                {/* La linea curva tratteggiata */}
                <div className="curved-line-bg"></div>

                <div className="nodes-list">
                  {teams.map((team, index) => (
                    <div key={team.id} className="node-row">
                      {/* Il cerchio numerato sulla curva */}
                      <div className="node-circle">
                        <span className="node-number">{team.id}</span>
                      </div>
                      
                      {/* Linea di connessione orizzontale */}
                      <div className="connector-line"></div>
                      
                      {/* Card del Team */}
                      <div className="team-card">
                        <div className="card-header">
                          <i className={`fa-solid ${team.icon}`}></i>
                          <h4>{team.title}</h4>
                        </div>
                        <p>{team.members}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </section>

          {/* DESTRA: Contenuto Testuale */}
          <section className="text-side">
            <div className="text-content">
              <h1>Chi Siamo</h1>
              <p className="lead-text">
                Benvenuti in <strong>School4Life</strong>. Il nostro modello organizzativo è ispirato 
                alla crescita continua e all'interconnessione tra i reparti.
              </p>

              <div className="text-block">
                <h3>La nostra Struttura</h3>
                <p>
                  Come puoi vedere dal grafico a sinistra, ogni team è un nodo essenziale. 
                  Dallo sviluppo web al marketing, ogni numero rappresenta un passaggio fondamentale 
                  nella creazione del valore.
                </p>
              </div>

              <div className="text-block">
                <h3>Integrazione e Sviluppo</h3>
                <p>
                  Non esistono compartimenti stagni. Il flusso di lavoro parte dall'ideazione (Design), 
                  passa per la fattibilità (Economia) e si concretizza nella realizzazione (Web & Fisico), 
                  supportata dalla logistica e comunicata dal Marketing.
                </p>
                <p>
                  Scrivendo qui, il testo scorrerà mentre la struttura a sinistra rimarrà 
                  sempre visibile come riferimento visivo.
                </p>
              </div>
              
              {/* Spazio extra per dimostrare lo scroll */}
              <div className="text-block" style={{marginTop: '50px'}}>
                <h3>Visione Futura</h3>
                <p>
                  Il nostro obiettivo è espandere questi nodi, creando nuove connessioni 
                  e integrando nuove competenze nel prossimo futuro.
                </p>
              </div>

            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  )
}