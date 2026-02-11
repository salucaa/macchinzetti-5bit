import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Vetrina from './pages/Vetrina.jsx'
import ChiSiamo from './pages/ChiSiamo.jsx'
import Sostieni from './pages/Sostieni.jsx'
import FAQs from './pages/FAQs.jsx'
import Privacy from './pages/Privacy.jsx'
import Cookies from './pages/Cookies.jsx'
import Contatti from './pages/Contatti.jsx'
import Regole from './pages/Regole.jsx'
import Navbar from './components/Navbar.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="app-wrapper">
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vetrina" element={<Vetrina />} />
        <Route path="/chi-siamo" element={<ChiSiamo />} />
        <Route path="/sostieni" element={<Sostieni />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/contatti" element={<Contatti />} />
        <Route path="/regole" element={<Regole />} />
      </Routes>
    </div>
  )
}
