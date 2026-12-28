// Ilustraciones de línea que ocupan el lugar de la foto hasta tener fotografía real.
const PATHS = {
  cup: 'M12 26h32v10a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14zM44 29h4a6 6 0 0 1 0 12h-5M8 55h40M22 19c-4-4 4-6 0-11M32 19c-4-4 4-6 0-11',
  glass: 'M17 18h30l-4 38H21zM18.500 30h27M36 18l5-13M25 36h7v7h-7zM33 44h6v6h-6z',
  burger: 'M10 28c0-10 9-16 22-16s22 6 22 16zM8 35c4 4 8-3 12 0s8 3 12 0 8 3 12 0 8 4 12 0M10 42h44v3a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7zM24 20h.1M33 18h.1M41 22h.1',
  sandwich: 'M8 24 32 12l24 12-24 12zM8 24v6l24 12 24-12v-6M8 36v6l24 12 24-12v-6',
  bowl: 'M8 30h48c0 14-9 22-19 22H27C17 52 8 44 8 30zM14 30c0-7 6-11 11-8 2-7 12-8 14-1 6-3 11 2 11 9M26 57h12',
  plate: 'M32 14a18 18 0 1 0 .1 0M32 22a10 10 0 1 0 .1 0M6 12v12M10 12v12M6 24h4M8 24v28M56 12c-4 4-4 14 0 18zM56 30v22',
  waffle: 'M14 14h36v36H14zM26 14v36M38 14v36M14 26h36M14 38h36M28 14c0-6 8-6 8 0',
  share: 'M6 44h52M10 44c0-12 10-20 22-20s22 8 22 20M32 24v-4M29 17h6M18 38c2-4 5-6 9-7M14 50h36',
}
export default function Glyph({ name, className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
