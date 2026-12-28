// Distribución de mesas: [x, y, z, giro]. La primera es la mesa principal.
export const TABLE_SPOTS = [
  [0.1, 0, 2.3, 0],
  [-2.42, 0, 1.55, 0],
  [-2.42, 0, 0.05, 0],
  [-2.42, 0, -1.45, 0],
  [-2.42, 0, -2.95, 0],
  [2.35, 0, 0.75, 0],
  [2.35, 0, -1.35, 0],
]

// Sillas: el respaldo queda hacia -Z local.
const Q = Math.PI / 2
export const CHAIR_SPOTS = [
  [0.02, 0, 1.56, 0.12],
  [-1.72, 0, 1.55, -Q + 0.1],
  [-1.72, 0, 0.05, -Q - 0.14],
  [-1.7, 0, -1.45, -Q],
  [-1.72, 0, -2.95, -Q + 0.12],
  [2.33, 0, 0.02, 0.06],
  [2.37, 0, 1.46, Math.PI - 0.1],
  [2.33, 0, -2.08, -0.08],
  [2.37, 0, -0.62, Math.PI + 0.1],
]
