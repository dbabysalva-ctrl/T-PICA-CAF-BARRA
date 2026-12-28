import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'

export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.500 20.500l1.300-4.200a8.500 8.500 0 1 1 3.200 3z" />
        <path d="M8.800 8.300c.2 3.600 3.200 6.600 6.800 6.900l1-1.900-2.200-1.200-1 .9c-1-.4-1.900-1.300-2.300-2.300l.9-1L10.800 7.500z" />
      </svg>
    </a>
  )
}
