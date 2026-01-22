export default function Test() {
  const styles = `
        :root {
            --bg-color: #f4f4f9;
            --color-web: #5c78d3;
            --color-mkt: #4dbbc4;
            --color-eco: #9b59b6;
            --color-dfis: #e91e63;
            --color-ddig: #ff9800;
        }
        .infographic-section {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 80vh;
            background-color: var(--bg-color);
            padding: 40px;
            gap: 60px;
        }
        .main-node {
            width: 180px;
            height: 180px;
            background: white;
            border-radius: 50%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            z-index: 5;
            text-align: center;
            border: 1px solid #eee;
            position: relative;
        }
        .main-node h2 { margin: 0; font-size: 1.5rem; color: #333; font-weight: bold; }
        .main-node p { font-size: 0.7rem; color: #888; margin: 5px 0; letter-spacing: 1px; }
        .infographic-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
            position: relative;
        }
        .item {
            display: flex;
            align-items: center;
            position: relative;
        }
        .item::before {
            content: "";
            position: absolute;
            right: 100%;
            top: 50%;
            width: 60px;
            height: 2px;
            background: #d1d1d1;
            z-index: 1;
        }
        .item:nth-child(1)::before { transform: rotate(-22deg) translate(5px, -15px); width: 80px; }
        .item:nth-child(2)::before { transform: rotate(-10deg) translate(2px, -5px); width: 70px; }
        .item:nth-child(4)::before { transform: rotate(10deg) translate(2px, 5px); width: 70px; }
        .item:nth-child(5)::before { transform: rotate(22deg) translate(5px, 15px); width: 80px; }
        .icon-wrapper {
            width: 60px;
            height: 60px;
            background: white;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            z-index: 3;
            margin-right: -25px;
            border: 1px solid #eee;
        }
        .icon-wrapper i { font-size: 1.5rem; color: #555; }
        .content-box {
            padding: 12px 35px 12px 40px;
            color: white;
            width: 250px;
            clip-path: polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%);
            transition: transform 0.3s ease;
        }
        .content-box:hover { transform: translateX(8px); }
        .content-box h4 { 
            margin: 0; 
            font-size: 0.85rem; 
            text-transform: uppercase; 
            border-bottom: 1px solid rgba(255,255,255,0.3);
            padding-bottom: 4px;
            margin-bottom: 6px;
        }
        .content-box p { 
            margin: 0; 
            font-size: 0.75rem; 
            line-height: 1.4; 
            white-space: pre-line;
        }
        .item:nth-child(1) .content-box { background-color: var(--color-web); }
        .item:nth-child(2) .content-box { background-color: var(--color-mkt); }
        .item:nth-child(3) .content-box { background-color: var(--color-eco); }
        .item:nth-child(4) .content-box { background-color: var(--color-dfis); }
        .item:nth-child(5) .content-box { background-color: var(--color-ddig); }
  `
  return (
    <>
      <style>{styles}</style>
      <section className="infographic-section">
        <div className="main-node">
          <h2>S4L</h2>
          <p>L'ORGANIZZAZIONE</p>
          <div style={{ display: 'flex', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', background: 'var(--color-web)' }}></div>
            <div style={{ width: '8px', height: '8px', background: 'var(--color-mkt)' }}></div>
            <div style={{ width: '8px', height: '8px', background: 'var(--color-eco)' }}></div>
            <div style={{ width: '8px', height: '8px', background: 'var(--color-dfis)' }}></div>
            <div style={{ width: '8px', height: '8px', background: 'var(--color-ddig)' }}></div>
          </div>
        </div>
        <div className="infographic-list">
          <div className="item">
            <div className="icon-wrapper">
              <i className="fa-solid fa-code"></i>
            </div>
            <div className="content-box">
              <h4>Web Development</h4>
              <p>Jorge Alejandro Ramos Ramos
                Andrea Luca, Samuele Viviano</p>
            </div>
          </div>
          <div className="item">
            <div className="icon-wrapper">
              <i className="fa-solid fa-bullhorn"></i>
            </div>
            <div className="content-box">
              <h4>Marketing</h4>
              <p>Gabriele Pierucci, Hervé Lillaz
                Alex Franchi</p>
            </div>
          </div>
          <div className="item">
            <div className="icon-wrapper">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <div className="content-box">
              <h4>Economia</h4>
              <p>Oussama Mouthaj
                Yannis Quendoz</p>
            </div>
          </div>
          <div className="item">
            <div className="icon-wrapper">
              <i className="fa-solid fa-compass-drafting"></i>
            </div>
            <div className="content-box">
              <h4>Design Fisico</h4>
              <p>Marta Raffa
                Davide Nicotera</p>
            </div>
          </div>
          <div className="item">
            <div className="icon-wrapper">
              <i className="fa-solid fa-pen-nib"></i>
            </div>
            <div className="content-box">
              <h4>Design Digitale</h4>
              <p>Christian Menegazzi
                Matteo Casella</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
