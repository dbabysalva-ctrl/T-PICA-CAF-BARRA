import { useState } from 'react'
import { BRAND, NAV } from '../data/brand.js'
import { BUSINESS, fullAddress, mapsUrl } from '../data/business.js'
import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'
import Dialog from './Dialog.jsx'
import { LogoFull } from './Logo.jsx'

export default function Footer({ onOpenMenu }) {
  const [privacy, setPrivacy] = useState(false)
  const social = Object.entries(BUSINESS.social).filter(([, url]) => url)
  return (
    <footer className="bg-espresso pb-28 pt-20 text-foam">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <LogoFull className="w-44 text-cream" />
          <p className="mt-6 font-display text-2xl">{BRAND.slogan}</p>
        </div>
        <nav aria-label="Pie de página" className="foot-links md:col-span-3">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <button type="button" onClick={() => onOpenMenu({})}>Carta completa</button>
        </nav>
        <div className="foot-links md:col-span-4">
          <a href={mapsUrl} target="_blank" rel="noreferrer">{fullAddress}</a>
          <a href={`tel:${BUSINESS.phoneInternational}`}>{BUSINESS.phoneDisplay}</a>
          <a href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noreferrer">WhatsApp</a>
          {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className="capitalize">{name}</a>)}
        </div>
      </div>
      <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-4 text-sm text-foam/80">
        <p>© {new Date().getFullYear()} {BUSINESS.name}</p>
        <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => setPrivacy(true)}>Privacidad</button>
      </div>
      <Dialog open={privacy} onClose={() => setPrivacy(false)} className="note-dialog" label="Privacidad">
        <div className="p-7">
          <h2 className="font-display text-2xl">Privacidad</h2>
          <p className="mt-4">Esta web no pide registro, no guarda datos personales y no usa cookies propias.</p>
          <p className="mt-3">Los enlaces a WhatsApp y Google abren esos servicios, que aplican sus propias políticas. Lo que escribas por WhatsApp lo recibe el equipo de Típica.</p>
          <button type="button" className="btn btn-green mt-6" onClick={() => setPrivacy(false)}>Entendido</button>
        </div>
      </Dialog>
    </footer>
  )
}
