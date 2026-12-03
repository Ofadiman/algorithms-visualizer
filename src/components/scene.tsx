import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { Move3D } from 'lucide-react'
import { Component, useLayoutEffect, type ReactNode } from 'react'
import { OrthographicCamera } from 'three'

import type { Position } from '../algorithms/graphs'

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function FitCamera({ width, height }: { width: number; height: number }) {
  const get = useThree((state) => state.get)
  const { width: canvasWidth, height: canvasHeight } = useThree((state) => state.size)

  useLayoutEffect(() => {
    const { camera, invalidate } = get()
    if (!(camera instanceof OrthographicCamera)) return

    camera.zoom = Math.min(canvasWidth / width, canvasHeight / height)
    camera.updateProjectionMatrix()
    invalidate()
  }, [get, canvasWidth, canvasHeight, width, height])

  return null
}

export function Scene({
  children,
  label,
  position,
  target,
  width,
  height,
  className = '',
  badge,
  hint = true
}: {
  children: ReactNode
  label: string
  position: Position
  target: Position
  width: number
  height: number
  className?: string
  badge?: ReactNode
  hint?: boolean
}) {
  const fallback = (
    <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-slate-200">
      The 3D view requires WebGL. You can still use the playback controls and read each step.
    </p>
  )

  return (
    <figure className={`scene relative isolate overflow-hidden ${className}`} aria-label={label}>
      <SceneBoundary fallback={fallback}>
        <Canvas
          orthographic
          camera={{ position: [...position], near: 0.1, far: 100 }}
          dpr={[1, 1.5]}
          frameloop="demand"
          fallback={fallback}
          aria-hidden="true"
        >
          <FitCamera width={width} height={height} />
          <ambientLight intensity={0.75} />
          <directionalLight position={[-4, 9, 7]} intensity={2.8} color="#e0ecff" />
          <directionalLight position={[8, 3, -5]} intensity={2} color="#7667ff" />
          <gridHelper args={[38, 34, '#303967', '#303967']} position={[0, -0.05, 0]} />
          <OrbitControls
            target={[...target]}
            enablePan={false}
            enableDamping
            minZoom={14}
            maxZoom={120}
            maxPolarAngle={Math.PI / 2.08}
          />
          {children}
        </Canvas>
        {hint && (
          <figcaption className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 rounded-lg bg-[#12162c]/85 px-3 py-2 text-xs font-medium text-slate-200">
            <Move3D size={15} aria-hidden="true" />
            Drag to rotate
          </figcaption>
        )}
      </SceneBoundary>
      {badge && <div className="pointer-events-none absolute top-4 left-4">{badge}</div>}
    </figure>
  )
}
