const SHOTS = [
  ['muro', 'Muro verde', 'Follaje de piso a techo junto al sofá corrido. El rincón para trabajar o alargar la tarde.', 'wide'],
  ['barra', 'La barra', 'Madera acanalada, máquina de espresso y métodos a la vista.', ''],
  ['mesa', 'Las mesas', 'Tableros de madera y sillas negras, pensadas para dos y fáciles de juntar.', ''],
  ['mural', 'El mural', 'Un muro cálido que cuenta el camino del cafetal a la taza.', 'wide'],
]

export default function Gallery() {
  return (
    <section id="espacio" className="section bg-cream text-ink">
      <div className="wrap">
        <h2 className="display-lg reveal max-w-[15ch]">Un refugio de madera, hojas y luz ámbar.</h2>
        <div className="gallery">
          {SHOTS.map(([id, title, text, size]) => (
            <figure key={id} className={`reveal ${size}`}>
              <img src={`/images/${id}-3d.webp`} alt={`Visualización 3D: ${title.toLowerCase()}`} loading="lazy" decoding="async" width="1400" height="875" />
              <figcaption><strong>{title}</strong> {text}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-[.95rem] text-ink/75">Imágenes de la recreación 3D del local. No son fotografías.</p>
      </div>
    </section>
  )
}
