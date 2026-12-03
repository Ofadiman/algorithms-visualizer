import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useRef } from 'react'
import { MathUtils, type Mesh } from 'three'

import type { SortFrame } from '../algorithms/sort'
import { Scene } from './scene'

export const sortColors = {
  idle: '#7476fc',
  compare: '#ffbc70',
  change: '#67d8ff',
  complete: '#55e4ac'
}

const previewValues = [7, 11, 9, 14, 10, 16, 13, 19, 16, 20]
const previewColors = [
  '#6965e8',
  '#8285f9',
  '#7772f1',
  '#a084ff',
  '#8082ff',
  '#8e7aff',
  '#70a4ff',
  '#6ad9f2',
  '#789bff',
  '#b099ff'
]

function Bar({ x, width, height, color }: { x: number; width: number; height: number; color: string }) {
  const mesh = useRef<Mesh>(null)
  const invalidate = useThree((state) => state.invalidate)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useLayoutEffect(() => invalidate(), [height, invalidate])

  useFrame((_, delta) => {
    if (!mesh.current) return

    const nextHeight = MathUtils.damp(mesh.current.scale.y, height, 19, Math.min(delta, 1 / 30))
    const settled = reducedMotion || Math.abs(nextHeight - height) < 0.004
    const scale = settled ? height : nextHeight
    mesh.current.scale.y = scale
    mesh.current.position.y = scale / 2
    if (!settled) invalidate()
  })

  return (
    <mesh ref={mesh} position-x={x}>
      <boxGeometry args={[width, 1, 0.58]} />
      <meshStandardMaterial color={color} roughness={0.47} metalness={0.15} />
    </mesh>
  )
}

function Bars({ values, colors }: { values: readonly number[]; colors: readonly string[] }) {
  const pitch = 9.5 / values.length

  return values.map((value, index) => (
    <Bar
      key={index}
      x={(index - (values.length - 1) / 2) * pitch}
      width={Math.min(pitch * 0.74, 0.8)}
      height={value * 0.205}
      color={colors[index]}
    />
  ))
}

export function SortScene({ frame }: { frame: SortFrame }) {
  const colors = frame.values.map((_, index) => {
    if (frame.operation === 'complete') return sortColors.complete
    if (!frame.active.includes(index)) return sortColors.idle
    return frame.operation === 'compare' ? sortColors.compare : sortColors.change
  })

  return (
    <Scene
      label="3D sorting bars"
      position={[4.3, 6.6, 14]}
      target={[0, 1.75, 0]}
      width={11.4}
      height={6.6}
      className="h-[19rem] sm:h-[26rem]"
    >
      <Bars values={frame.values} colors={colors} />
    </Scene>
  )
}

export function SortPreview() {
  return (
    <Scene
      label="3D sorting preview"
      position={[6.8, 6.3, 12]}
      target={[0, 1.72, 0]}
      width={11}
      height={6.2}
      className="h-[17rem] rounded-[1.65rem] sm:h-[22rem]"
      badge={
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
          <span className="size-1.5 rounded-full bg-[#8de9ff]" />
          3D sorting preview
        </span>
      }
    >
      <Bars values={previewValues} colors={previewColors} />
    </Scene>
  )
}
