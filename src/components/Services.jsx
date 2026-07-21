import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { services } from '../data'

const ease = [0.22, 1, 0.36, 1]

export default function Services() {
  return (
    <section id="servicos">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Menu de serviços</Reveal>
        <Reveal as="h2" delay={0.05}>O que fazemos<br />por você</Reveal>

        <div className="serv-grid">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className="serv-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease }}
              whileHover={{ y: -8 }}
            >
              <figure>
                <img src={s.img} alt={s.alt} loading="lazy" />
              </figure>
              <div className="serv-body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="preco">
                  {s.price} <small>{s.from}</small>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
