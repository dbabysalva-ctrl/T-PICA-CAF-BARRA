import { BRAND } from '../data/brand.js'
import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'

export function Welcome() {
  return (
    <section id="historia" className="section bg-cream text-ink">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <h2 className="display-xl reveal lg:col-span-7">{BRAND.slogan}</h2>
        <div className="prose-lg reveal lg:col-span-5 lg:pt-3">
          <p>Típica es un lugar de encuentro en Ventanilla. Aquí se viene por una buena taza y uno se queda por la conversación, la comida y la gente.</p>
          <p>Café de especialidad, brunch y cocina peruana en un salón de madera, plantas y luz cálida. {BRAND.phrase}</p>
        </div>
      </div>
    </section>
  )
}

export function Experience({ onOpenMenu }) {
  const rows = [
    ['El café', 'Espresso bar, bebidas frías y cold brew. Pide lo de siempre o pregunta en la barra qué hay detrás de tu taza.', 'Ver cafés', { group: 'cafe' }],
    ['La cocina', 'Desayunos con café, burgers artesanales, poke bowls y platos de fondo como el lomo fino saltado.', 'Ver cocina', { group: 'fondos' }],
    ['La mesa', 'Tequeños, alitas y quesadillas al centro. Hay comidas que salen mejor cuando se comparten.', 'Ver para compartir', { category: 'antojitos-para-compartir' }],
  ]
  return (
    <section className="section bg-espresso text-foam">
      <div className="wrap">
        <h2 className="display-lg reveal max-w-[16ch]">Una buena taza, algo rico y un lugar donde quedarse.</h2>
        <div className="mt-12">
          {rows.map(([title, text, cta, req]) => (
            <div key={title} className="exp-row reveal">
              <h3 className="font-display text-3xl text-glow">{title}</h3>
              <p className="max-w-[52ch] text-lg leading-relaxed">{text}</p>
              <button type="button" className="btn btn-amber justify-self-start lg:justify-self-end" onClick={() => onOpenMenu(req)}>{cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Culture() {
  return (
    <section className="section bg-espresso text-foam">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <h2 className="display-lg">Descubre todo lo que hay detrás de una taza.</h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">El mismo grano cambia según cómo lo prepares. Pregunta en la barra por los métodos disponibles, los talleres y las recetas para hacer en casa.</p>
          <a className="btn btn-green mt-7" href={whatsappUrl(MESSAGES.workshop)} target="_blank" rel="noreferrer">Consultar por talleres</a>
        </div>
        <dl className="methods lg:col-span-6 lg:col-start-7">
          {[
            ['Chemex', 'Filtro de papel grueso y jarra de vidrio. Suele dar una taza limpia y ligera.'],
            ['V60', 'Cono con estrías en espiral. El vertido en círculos marca el ritmo y el sabor.'],
            ['Espresso', 'Agua a presión y pocos segundos. Es la base de casi toda la barra.'],
            ['Cold brew', 'Extracción lenta en frío, durante horas. Suave, y se sirve con hielo.'],
          ].map(([t, d]) => (
            <div key={t} className="reveal"><dt>{t}</dt><dd>{d}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Events() {
  return (
    <section id="experiencias" className="section bg-foam text-ink">
      <div className="wrap">
        <h2 className="display-lg reveal max-w-[18ch]">Más que café, experiencias que se comparten.</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <article className="event reveal bg-green text-cream lg:col-span-3">
            <h3>Talleres y catas</h3>
            <p>Para aprender a preparar, oler y probar café con más atención. Escríbenos y te contamos las próximas fechas.</p>
            <a className="btn btn-cream" href={whatsappUrl(MESSAGES.workshop)} target="_blank" rel="noreferrer">Preguntar por fechas</a>
          </article>
          <article className="event reveal bg-cream lg:col-span-2">
            <h3>Reuniones y grupos</h3>
            <p>Cumpleaños, reuniones de trabajo, eventos y activaciones. Dinos cuántos son y qué tienen en mente.</p>
            <a className="btn btn-green" href={whatsappUrl(MESSAGES.group)} target="_blank" rel="noreferrer">Consultar para un grupo</a>
          </article>
        </div>
      </div>
    </section>
  )
}
