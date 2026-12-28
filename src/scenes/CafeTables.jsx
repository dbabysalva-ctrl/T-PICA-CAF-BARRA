import { useMemo } from 'react'
import { box, cyl, merge, rbox, repeat, tube } from './geometry.js'
import { CHAIR_SPOTS, TABLE_SPOTS } from './layout.js'

const chairFrame = () => {
  const r = 0.0115
  return [
    // Patas traseras que suben y forman el respaldo curvo
    tube([[-0.2, 0, -0.23], [-0.19, 0.45, -0.19], [-0.19, 0.72, -0.235], [-0.12, 0.83, -0.26], [0, 0.855, -0.27], [0.12, 0.83, -0.26], [0.19, 0.72, -0.235], [0.19, 0.45, -0.19], [0.2, 0, -0.23]], r, 44, 7),
    tube([[-0.21, 0, 0.21], [-0.185, 0.45, 0.17]], r, 4, 7),
    tube([[0.21, 0, 0.21], [0.185, 0.45, 0.17]], r, 4, 7),
    tube([[-0.19, 0.2, 0.19], [-0.19, 0.2, -0.21]], 0.008, 2, 6),
    tube([[0.19, 0.2, 0.19], [0.19, 0.2, -0.21]], 0.008, 2, 6),
    // Varillas del respaldo
    ...[-0.095, 0, 0.095].map((x) => tube([[x, 0.46, -0.19], [x, 0.66, -0.225], [x * 0.95, 0.838, -0.262]], 0.007, 6, 6)),
  ]
}
const chairSeat = () => rbox(0.42, 0.035, 0.41, 0.017, 0, 0.462, -0.005)

const tableFrame = () => [
  cyl(0.026, 0.026, 0.7, 0, 0.365, 0, 14),
  cyl(0.225, 0.235, 0.016, 0, 0.012, 0, 32),
  cyl(0.05, 0.09, 0.03, 0, 0.034, 0, 20),
  box(0.5, 0.02, 0.05, 0, 0.712, 0),
  box(0.05, 0.02, 0.5, 0, 0.712, 0),
]

function banquette() {
  const z0 = -5.1
  const z1 = 3.0
  const panels = 18
  const w = (z1 - z0) / panels
  const parts = []
  for (let i = 0; i < panels; i++) {
    const z = z0 + w * (i + 0.5)
    parts.push(rbox(0.15, 0.5, w - 0.008, 0.045, -3.47, 0.75, z))
    if (i % 2 === 0) parts.push(rbox(0.56, 0.13, w * 2 - 0.01, 0.045, -3.26, 0.435, z + w / 2))
  }
  return { leather: merge(parts), base: box(0.5, 0.37, z1 - z0, -3.3, 0.185, (z0 + z1) / 2) }
}

export default function CafeTables({ m }) {
  const g = useMemo(() => {
    const tops = TABLE_SPOTS.map(([x, , z], i) => {
      const s = i ? 0.68 : 0.82
      return [box(s, 0.032, s, x, 0.736, z), box(s - 0.02, 0.012, s - 0.02, x, 0.715, z)]
    })
    const small = TABLE_SPOTS.slice(1)
    const seat = banquette()
    return {
      tops: merge(tops),
      ink: merge([repeat(tableFrame, TABLE_SPOTS), repeat(chairFrame, CHAIR_SPOTS), repeat(chairSeat, CHAIR_SPOTS)]),
      cups: merge(small.map(([x, , z], i) => {
        const dx = i % 2 ? 0.1 : -0.12
        return [cyl(0.036, 0.024, 0.052, x + dx, 0.79, z + 0.08, 18), cyl(0.062, 0.045, 0.009, x + dx, 0.758, z + 0.08, 22)]
      })),
      pots: merge(small.map(([x, , z]) => cyl(0.04, 0.032, 0.075, x + 0.02, 0.79, z - 0.16, 16))),
      ...seat,
    }
  }, [])

  return (
    <group>
      <mesh geometry={g.tops} material={m.oak} castShadow receiveShadow />
      <mesh geometry={g.ink} material={m.ink} castShadow />
      <mesh geometry={g.cups} material={m.ceramic} castShadow />
      <mesh geometry={g.pots} material={m.clay} castShadow />
      <mesh geometry={g.leather} material={m.leather} castShadow receiveShadow />
      <mesh geometry={g.base} material={m.oakDark} receiveShadow />
    </group>
  )
}
