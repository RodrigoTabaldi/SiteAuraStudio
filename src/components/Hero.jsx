import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

function Line({ children, delay = 0, gold }) {
  return (
    <span className="linha">
      <motion.span
        style={gold ? { color: 'var(--gold)' } : undefined}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  return (
    <header className="hero" id="topo">
      <div className="hero-bg" role="img" aria-label="Interior elegante do salão com cadeiras e espelhos" />
      <div className="hero-veil" aria-hidden="true" />

      <div className="hero-conteudo">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          Salão de beleza · Rondonópolis MT
        </motion.p>

        <h1>
          <Line delay={0.15}>Sua beleza,</Line>
          <Line delay={0.3} gold>nossa arte.</Line>
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease }}
        >
          Corte, cor, unhas e estética em um espaço pensado para você sair diferente de
          como entrou — por dentro e por fora.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease }}
        >
          <a className="btn" href="#agendar">Agendar horário</a>
          <a className="btn btn-ghost" href="#servicos">Ver serviços</a>
        </motion.div>
      </div>

      <motion.span
        className="scroll-hint"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.4 }}
      >
        Role para descobrir
      </motion.span>
    </header>
  )
}
