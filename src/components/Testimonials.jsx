import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { testimonials } from '../data'

const ease = [0.22, 1, 0.36, 1]

export default function Testimonials() {
  return (
    <section id="depoimentos">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Quem já viveu</Reveal>
        <Reveal as="h2" delay={0.05}>Elas contam melhor</Reveal>

        <div className="depo-grid">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              className="depo"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              whileHover={{ y: -6 }}
            >
              <p>{t.text}</p>
              <footer>{t.name}</footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
