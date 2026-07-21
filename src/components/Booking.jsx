import Reveal from './Reveal'
import { WHATS, TEL } from '../data'

export default function Booking() {
  return (
    <section id="agendar">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Agende agora</Reveal>
        <Reveal as="h2" delay={0.05}>
          Seu horário está <span>esperando</span>
        </Reveal>

        <Reveal className="horarios" delay={0.1} aria-label="Horários de funcionamento">
          <span>Ter–Sex · 9h às 19h</span>
          <span>Sábado · 8h às 17h</span>
        </Reveal>

        <Reveal className="hero-cta" delay={0.15}>
          <a className="btn" href={WHATS} target="_blank" rel="noopener noreferrer">
            Agendar pelo WhatsApp
          </a>
          <a className="btn btn-ghost" href={TEL}>Ligar agora</a>
        </Reveal>
      </div>
    </section>
  )
}
