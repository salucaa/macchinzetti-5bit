import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Vetrina from './pages/Vetrina.jsx'
import ChiSiamo from './pages/ChiSiamo.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

export default function App() {
  return (
    <>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/vetrina">Vetrina</Link></li>
          <li><Link to="/sostieni">Sostieni</Link></li>
          <li><Link to="/chi-siamo">Chi Siamo</Link></li>
          <li><Link to="/faqs">FAQs</Link></li>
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