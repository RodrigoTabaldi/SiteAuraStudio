import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { gallery } from '../data'

const ease = [0.22, 1, 0.36, 1]

export default function Gallery() {
  return (
    <section id="galeria">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Portfólio</Reveal>
        <Reveal as="h2" delay={0.05}>Trabalhos que falam</Reveal>

        <div className="gal-grid">
          {gallery.map((g, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.06, ease }}
            >
              <img src={g.img} alt={g.alt} loading="lazy" />
              <figcaption>{g.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
