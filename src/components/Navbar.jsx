import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrolled } from '../hooks/useScrolled'

const links = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#experiencia', label: 'O Studio' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#local', label: 'Localização' },
]

export default function Navbar() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)

  // Bloqueia o scroll do body quando o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <nav className={scrolled ? 'nav scrolled' : 'nav'} aria-label="Navegação principal">
      <a className="logo" href="#topo" onClick={() => setOpen(false)}>
        Aura <em>Studio</em>
      </a>

      <button
        className={open ? 'menu-toggle open' : 'menu-toggle'}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span></span><span></span><span></span>
      </button>

      <ul className="nav-links" id="menu">
        {links.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
        <li><a className="btn" href="#agendar">Agendar</a></li>
      </ul>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="nav-links mobile"
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </motion.li>
            ))}
            <motion.li
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + links.length * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <a className="btn" href="#agendar" onClick={() => setOpen(false)}>Agendar</a>
            </motion.li>
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  )
}
