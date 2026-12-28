import { BUSINESS } from '../data/business.js'
import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'

export default function Reviews() {
  const { value, max, count } = BUSINESS.rating
  return (
    <section className="section bg-green text-cream">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div className="reveal">
          <h2 className="display-lg">Tipicalovers</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed">Así llamamos a quienes vuelven: por su café de siempre, por el antojo del fin de semana o porque quedaron en verse aquí. Ventanilla tiene un lugar para el buen café.</p>
          <a className="btn btn-cream mt-7" href={whatsappUrl(MESSAGES.reserve)} target="_blank" rel="noreferrer">Reservar mesa</a>
        </div>
        <div className="reveal lg:justify-self-end">
          <p className="font-display text-5xl leading-tight sm:text-6xl">{value} de {max}</p>
          <p className="mt-3 max-w-[34ch] text-lg">Calificación en Google Maps, con {count} reseñas. La cifra puede haber cambiado.</p>
          <a className="btn btn-outline-cream mt-7" href={BUSINESS.googleProfile} target="_blank" rel="noreferrer">Leer reseñas en Google</a>
        </div>
      </div>
    </section>
  )
}
