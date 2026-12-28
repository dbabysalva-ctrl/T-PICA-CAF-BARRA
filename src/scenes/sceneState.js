// Estado mutable compartido entre la interfaz y el bucle 3D, sin re-render de React.
export const sceneState = {
  night: 1, // 0 = día, 1 = noche cálida
  scroll: 0, // avance del scroll sobre el hero, 0..1
  reduced: false,
  invalidate: () => {},
}

// orbit: gira alrededor del objetivo. Sin orbit, la cámara mira alrededor desde su sitio.
export const VIEWS = {
  salon: { pos: [0.52, 1.36, 3.92], target: [-0.42, 1.1, -2.2], yaw: 0.3, pitch: 0.1 },
  mesa: { pos: [0.14, 1.3, 2.95], target: [0.07, 0.77, 2.33], yaw: 0.75, pitch: 0.16, orbit: true },
  barra: { pos: [1.0, 1.52, -1.75], target: [0.55, 1.22, -5.0], yaw: 0.36, pitch: 0.1 },
  muro: { pos: [0.1, 1.5, 0.9], target: [-3.5, 1.42, -1.5], yaw: 0.3, pitch: 0.1 },
  mural: { pos: [-1.1, 1.5, 0.75], target: [3.5, 1.55, -1.3], yaw: 0.3, pitch: 0.1 },
}

// Encuadres propios para pantallas verticales.
export const PORTRAIT = {
  salon: { pos: [0.05, 1.42, 4.25], target: [-0.85, 1.04, -2.2] },
  mesa: { pos: [0.07, 1.62, 3.25], target: [0.09, 0.77, 2.32] },
  barra: { pos: [0.85, 1.55, -0.9], target: [0.55, 1.3, -5.0] },
}

export const HOTSPOTS = [
  { id: 'muro', label: 'Muro verde', position: [-3.2, 1.75, -4.6], view: 'muro' },
  { id: 'taza', label: 'Taza de café', position: [-0.1, 0.94, 2.36], view: 'mesa' },
  { id: 'mesa', label: 'Mesa', position: [0.36, 0.92, 2.1], view: 'mesa' },
]
