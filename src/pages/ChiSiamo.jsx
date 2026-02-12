import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Logo2 from '../../immagini/navbar/logo2.png'

const teams = [
  { id: '01', icon: 'fa-code', title: 'Web Dev', color: '#5c78d3', members: ['J. Alejandro Ramos', 'Andrea Luca', 'Samuele Viviano'] },
  { id: '02', icon: 'fa-bullhorn', title: 'Marketing', color: '#4dbbc4', members: ['G. Pierucci', 'H. Lillaz', 'A. Franchi'] },
  { id: '03', icon: 'fa-chart-line', title: 'Economia', color: '#9b59b6', members: ['O. Mouthaj', 'Yannis Quendoz'] },
  { id: '04', icon: 'fa-drafting-compass', title: 'Design Fisico', color: '#e91e63', members: ['Marta Raffa', 'Davide Nicotera'] },
  { id: '05', icon: 'fa-pen-nib', title: 'Design Digitale', color: '#ff9800', members: ['C. Menegazzi', 'Matteo Casella'] },
]

const values = [
  { icon: 'fa-handshake', title: 'Collaborazione', desc: 'Ogni reparto lavora in sinergia per raggiungere obiettivi comuni.' },
  { icon: 'fa-lightbulb', title: 'Innovazione', desc: 'Portiamo idee nuove nella gestione scolastica con tecnologie moderne.' },
  { icon: 'fa-graduation-cap', title: 'Formazione', desc: 'Impariamo facendo: competenze reali per il mondo del lavoro.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: 'easeOut' },
  }),
}

const scalePop = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: 0.3 + i * 0.1, type: 'spring', stiffness: 200, damping: 15 },
  }),
}

const lineDraw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: 'easeInOut' },
  }),
}

export default function ChiSiamo() {
  return (
    <>
      <main>
        {/* === HERO === */}
        <section className="chi-hero">
          <div className="chi-hero-overlay"></div>
          <div className="chi-hero-grid"></div>
          <div className="chi-hero-content">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              Dietro ogni prodotto,<br />
              c'è una <span className="hero-accent">squadra</span>
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              School4Life è una cooperativa scolastica nata dalla classe 5B IT
              dell'ISITP Manzetti. Cinque reparti, un unico obiettivo.
            </motion.p>
          </div>
        </section>

        {/* === ORGANIGRAMMA SCHEMATICO === */}
        <section className="org-schema">
          <div className="org-schema-inner">

            {/* Nodo centrale */}
            <motion.div
              className="org-hub"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 150, damping: 12 }}
            >
              <img src={Logo2} alt="S4L" className="org-hub-logo" />
            </motion.div>

            {/* Linee SVG */}
            <svg className="org-lines" viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid meet">
              {[0, 1, 2, 3, 4].map(i => {
                const x = 100 + i * 200
                return (
                  <motion.path
                    key={i}
                    d={`M 500 0 Q 500 100 ${x} 200`}
                    fill="none"
                    stroke={teams[i].color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    variants={lineDraw}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i}
                  />
                )
              })}
            </svg>

            {/* Card dei reparti */}
            <div className="org-nodes">
              {teams.map((team, i) => (
                <motion.div
                  key={team.id}
                  className="org-node"
                  variants={scalePop}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <div className="org-node-ring" style={{ borderColor: team.color, boxShadow: `0 0 20px ${team.color}33` }}>
                    <i className={`fa-solid ${team.icon}`} style={{ color: team.color }}></i>
                  </div>
                  <h3 className="org-node-title">{team.title}</h3>
                  <div className="org-node-members">
                    {team.members.map((m, j) => (
                      <span key={j} className="org-member-tag">{m}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* === VALORI === */}
        <section className="chi-values-section">
          <div className="section-header">
            <motion.span
              className="section-tag"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >I nostri valori</motion.span>
            <motion.h2
              className="section-title"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >Cosa ci guida ogni giorno</motion.h2>
          </div>

          <div className="values-grid">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                className="value-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <div className="value-icon-wrap">
                  <i className={`fa-solid ${val.icon}`}></i>
                </div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* === 5A LINK === */}
        <section className="partner-section">
          <motion.div
            className="partner-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <i className="fa-solid fa-link"></i>
            <p>
              Scopri anche il progetto della <strong>classe 5A IT</strong>:
            </p>
            <a href="https://www.studio-matic.org" target="_blank" rel="noopener noreferrer" className="partner-link">
              www.studio-matic.org <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </motion.div>
        </section>

        {/* === CTA === */}
        <section className="home-cta-banner">
          <div className="cta-banner-content">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >Scopri cosa abbiamo creato</motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
            >Dai un'occhiata alla vetrina e trova i prodotti della nostra cooperativa.</motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
            >
              <Link to="/vetrina" className="btn-primary">Vai alla Vetrina <i className="fa-solid fa-arrow-right"></i></Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
