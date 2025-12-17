import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Vetrina from './pages/Vetrina.jsx'
import ChiSiamo from './pages/ChiSiamo.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import Logo from '../immagini/navbar/logo.png'
import CartIcon from '../immagini/navbar/Carello_spesa.svg'
import DonazioniIcon from '../immagini/navbar/donazioni.svg'
import OminoIcon from '../immagini/navbar/omino.png'
import FaqsIcon from '../immagini/navbar/faqs.svg'

export default function App() {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/">
              <img src={Logo} alt="logo S4L" />
            </Link>
          </li>
          <li>
            <Link to="/vetrina" className="nav-link-btn">
              <img src={CartIcon} alt="Carrello" className="btn-icon" />
              <span>Vetrina</span>
            </Link>
          </li>
          <li>
            <Link to="/sostieni" className="nav-link-btn">
              <img src={DonazioniIcon} alt="Donazioni" className="btn-icon" />
              <span>Sostieni</span>
            </Link>
          </li>
          <li>
            <Link to="/chi-siamo" className="nav-link-btn">
              <img src={OminoIcon} alt="Chi Siamo" className="btn-icon" />
              <span>Chi Siamo</span>
            </Link>
          </li>
          <li>
            <Link to="/faqs" className="nav-link-btn">
              <img src={FaqsIcon} alt="FAQS" className="btn-icon" />
              <span>FAQS</span>
            </Link>
          </li>
        </ul>
      </nav>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vetrina" element={<Vetrina />} />
        <Route path="/chi-siamo" element={<ChiSiamo />} />
        <Route path="/sostieni" element={<main><h1>Sostieni</h1><p>Coming soon…</p></main>} />
        <Route path="/faqs" element={<main><h1>FAQs</h1><p>Coming soon…</p></main>} />
      </Routes>
    </>
  )
}
