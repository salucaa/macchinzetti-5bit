<<<<<<< HEAD
import { motion } from "framer-motion"
import InstagramIcon from '../../immagini/social/instagram.svg'
=======
import Volantino1 from '../../immagini/volantini/volantino1.jpg'
import Volantino2 from '../../immagini/volantini/volantino2.jpg'
import Volantino3 from '../../immagini/volantini/volantino3.jpg'
import Volantino4 from '../../immagini/volantini/volantino4.jpg'
import Volantino5 from '../../immagini/volantini/volantino5.jpg'
import Articolo4 from '../../immagini/articoli/articolo4.jpg'
>>>>>>> main
import PaypalIcon from '../../immagini/social/paypal.svg'
import TikTokIcon from '../../immagini/social/TikTok.svg'
import InstagramIcon from '../../immagini/social/instagram.svg'
import { Link } from 'react-router-dom'

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: InstagramIcon,
    color: '#9316bd',
  },
  {
    name: 'PayPal',
    href: 'https://www.paypal.com/',
    icon: PaypalIcon,
    color: '#1e1ef6',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/',
    icon: TikTokIcon,
    color: '#d62492',
  },
]

export default function Home() {
  return (
<<<<<<< HEAD
    <main className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-black text-white flex items-center justify-center px-4">
      <div className="max-w-3xl w-full text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
        >
          School <span className="text-indigo-400">4</span> Life
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-zinc-300 text-lg md:text-xl mb-10"
        >
          Un progetto dedicato alla scuola, alla crescita e alla passione per il futuro.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="flex justify-center gap-6"
        >
          {socials.map((social) => (
            <motion.a
              key={social.name}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="group relative w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center shadow-lg"
              style={{ boxShadow: `0 0 0 0 ${social.color}` }}
            >
              <span
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: `0 0 25px ${social.color}` }}
              />
              <img

                src={social.icon}
                alt={social.name}
                style={{ width: '22px', height: '22px' }}
                className="relative z-10 object-contain"


              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </main>
=======
    <>
      <h1>School 4 Life</h1>
      <section className="slider-container">
        <div className="slider">
          <div className="slide-track">
            <div className="slide"><img src={Volantino1} alt="Volantino 1" /></div>
            <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
            <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
            <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
            <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
            <div className="slide"><img src={Articolo4} alt="Volantino 1" /></div>
            <div className="slide"><img src={Volantino2} alt="Volantino 2" /></div>
            <div className="slide"><img src={Volantino3} alt="Volantino 3" /></div>
            <div className="slide"><img src={Volantino4} alt="Volantino 4" /></div>
            <div className="slide"><img src={Volantino5} alt="Volantino 5" /></div>
          </div>
        </div>
      </section>
      <p>Paragrafo</p>
      <footer>
        <div className="socials-container">
          <a data-social="PayPal" href="https://www.paypal.com/" style={{ ['--accent-color']: '#1e1ef6' }}>
            <img src={PaypalIcon} alt="PayPal" />
          </a>
          <a data-social="TikTok" href="https://www.tiktok.com/" style={{ ['--accent-color']: '#d62492' }}>
            <img src={TikTokIcon} alt="TikTok" />
          </a>
          <a
            data-social="Instagram"
            href="https://www.instagram.com/s4l_studiomatic?igsh=M3lrN3Nkb3Zibmk1"
            style={{ ['--accent-color']: '#9316bd' }}
          >
            <img src={InstagramIcon} alt="instagram" />
          </a>
        </div>
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/cookies">Cookie Policy</Link>
      </footer>
    </>
>>>>>>> main
  )
}
