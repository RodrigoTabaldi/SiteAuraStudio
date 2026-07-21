import Reveal from './Reveal'
import { stats } from '../data'
import { useCountUp } from '../hooks/useCountUp'

function Stat({ n, label }) {
  const [ref, value] = useCountUp(n)
  return (
    <div className="stat">
      <b ref={ref}>{value.toLocaleString('pt-BR')}</b>
      <small>{label}</small>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experiencia">
      <div className="wrap exp-grid">
        <div className="exp-texto">
          <Reveal as="p" className="eyebrow">O Studio</Reveal>
          <Reveal as="h2" delay={0.05}>Mais que um salão, um ritual</Reveal>
          <Reveal as="p" delay={0.1}>
            O Aura nasceu para transformar o "dia de salão" em pausa de verdade: café
            passado na hora, playlist escolhida a dedo e profissionais que ouvem antes
            de tocar na tesoura.
          </Reveal>
          <Reveal as="p" delay={0.15}>
            Cada atendimento começa com uma conversa. Queremos entender sua rotina, seu
            estilo e o que você quer ver no espelho — e só então o trabalho começa.
          </Reveal>
          <Reveal className="exp-stats" delay={0.2}>
            {stats.map((s) => (
              <Stat key={s.label} n={s.n} label={s.label} />
            ))}
          </Reveal>
        </div>

        <Reveal className="exp-foto" delay={0.1}>
          <img
            src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=70"
            alt="Ambiente acolhedor do salão com iluminação suave"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}
