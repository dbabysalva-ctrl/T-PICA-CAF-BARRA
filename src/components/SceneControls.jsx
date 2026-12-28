import { BUSINESS, mapsUrl } from '../data/business.js'
import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'

const CAMERAS = [['salon', 'Salón'], ['mesa', 'Mesa'], ['barra', 'Barra']]

export default function SceneControls({ view, onView, night, onNight, onMenu, interactive }) {
  return (
    <div className="scene-bar">
      {interactive && (
        <>
          <div role="group" aria-label="Vista de cámara" className="segmented">
            {CAMERAS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={view === id} onClick={() => onView(id)}>{label}</button>
            ))}
          </div>
          <button type="button" role="switch" aria-checked={night} className="daynight" onClick={onNight} aria-label="Iluminación de noche">
            <span className="daynight-track" aria-hidden="true"><span /></span>
            <span aria-hidden="true">{night ? 'Noche' : 'Día'}</span>
          </button>
        </>
      )}
      <div className="scene-links">
        <a href={BUSINESS.hours ? '#ubicacion' : whatsappUrl(MESSAGES.hours)} {...(BUSINESS.hours ? {} : { target: '_blank', rel: 'noreferrer' })}>
          {BUSINESS.hours ? 'Horarios' : 'Consulta nuestros horarios'}
        </a>
        <a href={mapsUrl} target="_blank" rel="noreferrer">Google Maps</a>
        <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noreferrer">WhatsApp</a>
        <button type="button" onClick={onMenu}>Carta</button>
      </div>
    </div>
  )
}
