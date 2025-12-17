import LogoImg from '../../immagini/navbar/logo.png'

export default function Vetrina() {
  return (
    <main>
      <h1>Vetrina</h1>
      <div className="grid-container">
        <div className="card">
          <img src={LogoImg} alt="Nome articolo" className="card-img" />
          <h3 className="card-title">Nome articolo</h3>
          <p className="card-price">€ 24,99</p>
        </div>
      </div>
      <div className="grid-container">
        <div className="card">
          <img src={LogoImg} alt="Nome articolo" className="card-img" />
          <h3 className="card-title">Nome olly</h3>
          <p className="card-price">€ lim per f(x) x→∞</p>
        </div>
      </div>
    </main>
  )
}
