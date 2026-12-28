import { BUSINESS, directionsUrl, mapsUrl } from '../data/business.js'
import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'

export default function LocationSection() {
  const { address, hours } = BUSINESS
  return (
    <section id="ubicacion" className="section bg-cream text-ink">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-7">
          <h2 className="text-lg font-semibold text-wood-deep">Ubicación y visita</h2>
          <address className="mt-3 not-italic">
            <span className="display-xl block">{address.street}</span>
            <span className="mt-4 block text-xl">{address.district} {address.postalCode}, {address.country}</span>
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-green" href={directionsUrl} target="_blank" rel="noreferrer">Cómo llegar</a>
            <a className="btn btn-outline-ink" href={whatsappUrl(MESSAGES.reserve)} target="_blank" rel="noreferrer">Reservar mesa</a>
          </div>
          <p className="mt-4 max-w-[48ch] text-[.95rem] text-ink/75">La reserva se coordina por WhatsApp y queda lista cuando el equipo te la confirma.</p>
        </div>
        <dl className="visit reveal lg:col-span-4 lg:col-start-9">
          <div><dt>Horarios</dt><dd>
            {hours ? hours.map((h) => <span key={h.days} className="flex justify-between gap-4"><span>{h.days}</span><span>{h.hours}</span></span>)
              : <a href={whatsappUrl(MESSAGES.hours)} target="_blank" rel="noreferrer">Consulta nuestros horarios</a>}
          </dd></div>
          <div><dt>Teléfono</dt><dd><a href={`tel:${BUSINESS.phoneInternational}`}>{BUSINESS.phoneDisplay}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noreferrer">{BUSINESS.phoneDisplay}</a></dd></div>
          <div><dt>Mapa</dt><dd><a href={mapsUrl} target="_blank" rel="noreferrer">Abrir en Google Maps</a></dd></div>
        </dl>
      </div>
    </section>
  )
}
