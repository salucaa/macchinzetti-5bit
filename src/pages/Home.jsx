import InstagramIcon from '../../immagini/social/instagram.svg'
import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'

export default function Home() {
  return (
    <main>
      <h1>School 4 Life</h1>
      <p>Paragrafo</p>
      <div className="socials-container">
        <a data-social="Instagram" href="https://www.instagram.com/" style={{ ['--accent-color']: '#9316bd' }}>
          <img src={InstagramIcon} alt="Instagram" />
        </a>
        <a data-social="PayPal" href="https://www.paypal.com/" style={{ ['--accent-color']: '#1e1ef6' }}>
          <img src={PaypalIcon} alt="PayPal" />
        </a>
        <a data-social="TikTok" href="https://www.tiktok.com/" style={{ ['--accent-color']: '#d62492' }}>
          <img src={TikTokIcon} alt="TikTok" />
        </a>
      </div>
    </main>
  )
}
