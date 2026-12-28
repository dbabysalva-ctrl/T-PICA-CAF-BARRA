import * as THREE from 'three'
import { woodTexture, floorTexture, plasterTexture } from './textures.js'

export const PALETTE = {
  cream: '#F7EFE2', foam: '#EFE3D0', ink: '#111111', espresso: '#241711',
  oak: '#A66E38', green: '#2E5A36', leaf: '#4A7C44', amber: '#F5B041', glow: '#FFD27D',
}

export function createMaterials(tier) {
  const size = tier === 'low' ? 512 : 1024
  const oak = woodTexture(size)
  const floor = floorTexture(tier === 'low' ? 512 : 1024)
  const plaster = plasterTexture(512)
  const std = (o) => new THREE.MeshStandardMaterial(o)
  return {
    wall: std({ color: '#33211a', roughness: 0.92, bumpMap: plaster, bumpScale: 1.4 }),
    ceiling: std({ color: '#1b110c', roughness: 1 }),
    floor: std({ map: floor, roughness: 0.42, metalness: 0, envMapIntensity: 0.75 }),
    oak: std({ map: oak, roughness: 0.5 }),
    oakDark: std({ map: oak, color: '#7d8079', roughness: 0.62 }),
    ink: std({ color: PALETTE.ink, roughness: 0.42, metalness: 0.55 }),
    leather: std({ color: '#35231a', roughness: 0.5 }),
    steel: std({ color: '#d6cec2', roughness: 0.24, metalness: 1 }),
    brass: std({ color: '#c98f45', roughness: 0.3, metalness: 1 }),
    ceramic: std({ color: '#f6ecdd', roughness: 0.2, envMapIntensity: 0.9 }),
    clay: std({ color: '#9b5a34', roughness: 0.75 }),
    glass: new THREE.MeshStandardMaterial({
      color: '#fff4e2', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.24, envMapIntensity: 1.8, depthWrite: false, side: THREE.DoubleSide,
    }),
    coffee: std({ color: '#2a1108', roughness: 0.12 }),
  }
}
