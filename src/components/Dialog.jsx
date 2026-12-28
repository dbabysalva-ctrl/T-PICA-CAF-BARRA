import { useEffect, useRef } from 'react'

/** <dialog> nativo: atrapa el foco, cierra con Escape y devuelve el foco al abrirse/cerrarse. */
export default function Dialog({ open, onClose, className = '', label, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) {
      d.showModal()
      document.documentElement.classList.add('locked')
    }
    if (!open && d.open) d.close()
    return () => { if (open) document.documentElement.classList.remove('locked') }
  }, [open])
  return (
    <dialog
      ref={ref} aria-label={label} className={className}
      onClose={(e) => e.target === ref.current && onClose()}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && children}
    </dialog>
  )
}
