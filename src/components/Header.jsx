import { useEffect, useState } from 'react'
import { NAV } from '../data/brand.js'
import { MESSAGES, whatsappUrl } from '../utils/whatsapp.js'
import Dialog from './Dialog.jsx'
import { LogoCompact } from './Logo.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(scrollY > innerHeight * 0.7)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`site-header ${solid ? 'is-solid' : ''}`}>
      <a href="#inicio" aria-label="Típica Café Barra, inicio" className="flex min-h-11 items-center"><LogoCompact /></a>
      <nav aria-label="Principal" className="hidden gap-7 lg:flex">
        {NAV.map((n) => <a key={n.href} href={n.href} className="nav-link">{n.label}</a>)}
      </nav>
      <a className="btn btn-green btn-sm hidden lg:inline-flex" href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noreferrer">Reservar / Pedir por WhatsApp</a>
      <button type="button" className="burger lg:hidden" aria-label="Abrir menú" aria-haspopup="dialog" onClick={() => setOpen(true)}><span /><span /></button>
      <Dialog open={open} onClose={() => setOpen(false)} className="nav-drawer" label="Menú de navegación">
        <div className="flex h-full flex-col p-6">
          <button type="button" className="btn-text self-end" onClick={() => setOpen(false)}>Cerrar</button>
          <nav aria-label="Móvil" className="mt-6 flex flex-col">
            {NAV.map((n) => <a key={n.href} href={n.href} className="drawer-link" onClick={() => setOpen(false)}>{n.label}</a>)}
          </nav>
          <a className="btn btn-green mt-auto" href={whatsappUrl(MESSAGES.general)} target="_blank" rel="noreferrer">Reservar / Pedir por WhatsApp</a>
        </div>
      </Dialog>
    </header>
  )
}
