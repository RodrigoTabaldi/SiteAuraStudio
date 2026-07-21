import Reveal from './Reveal'

export default function Location() {
  return (
    <section id="local">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Onde estamos</Reveal>
        <Reveal as="h2" delay={0.05}>Vem nos visitar</Reveal>

        <Reveal className="local-grid" delay={0.1}>
          <div className="local-info">
            <p className="eyebrow" style={{ marginBottom: 0 }}>Aura Studio</p>
            <div className="local-item">
              <b>Endereço</b>
              Av. Amazonas, 1234 — Centro<br />
              Rondonópolis, MT · 78700-000
            </div>
            <div className="local-item">
              <b>Horários</b>
              Terça a Sexta · 9h às 19h<br />
              Sábado · 8h às 17h
            </div>
            <div className="local-item">
              <b>Contato</b>
              (66) 99999-9999<br />
              contato@aurastudio.com.br<br />
              @aurastudio.ro
            </div>
            <div className="local-item">
              <b>Estacionamento</b>
              Vagas próprias na lateral do prédio
            </div>
          </div>
          <div className="mapa">
            <iframe
              title="Mapa com a localização do Aura Studio em Rondonópolis"
              src="https://www.google.com/maps?q=Av.+Amazonas,+Centro,+Rondon%C3%B3polis,+MT&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
