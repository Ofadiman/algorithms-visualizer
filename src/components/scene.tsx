import { OrbitControls } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import { Move3D } from 'lucide-react'
import {
  Component,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentRef,
  type KeyboardEvent,
  type ReactNode,
  type Ref
} from 'react'
import { MathUtils, OrthographicCamera } from 'three'

import type { Position } from '../algorithms/graphs'

type Orbit = ComponentRef<typeof OrbitControls>

const touchQuery = '(pointer: coarse)'

function subscribeToPointer(onChange: () => void) {
  const query = window.matchMedia(touchQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const hasTouchPointer = () => window.matchMedia(touchQuery).matches

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function SceneCamera({
  width,
  height,
  target,
  controls,
  active,
  touch
}: {
  width: number
  height: number
  target: Position
  controls: Ref<Orbit>
  active: boolean
  touch: boolean
}) {
  const get = useThree((state) => state.get)
  const { width: canvasWidth, height: canvasHeight } = useThree((state) => state.size)
  const fitZoom = Math.min(canvasWidth / width, canvasHeight / height)
  const [x, y, z] = target

  useLayoutEffect(() => {
    const { camera } = get()
    camera.lookAt(x, y, z)
  }, [get, x, y, z])

  useLayoutEffect(() => {
    const { camera, invalidate } = get()
    if (!(camera instanceof OrthographicCamera)) return

    camera.zoom = fitZoom
    camera.updateProjectionMatrix()
    invalidate()
  }, [fitZoom, get])

  useEffect(() => {
    const { gl, invalidate } = get()
    const resume = () => invalidate()
    gl.domElement.addEventListener('webglcontextrestored', resume)
    return () => gl.domElement.removeEventListener('webglcontextrestored', resume)
  }, [get])

  return active ? (
    <OrbitControls
      ref={controls}
      target={[x, y, z]}
      enablePan={false}
      enableDamping={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
      enableZoom={touch}
      minZoom={fitZoom * 0.92}
      maxZoom={fitZoom * 2}
      maxPolarAngle={Math.PI / 2.08}
    />
  ) : null
}

export function Scene({
  children,
  label,
  position,
  target,
  width,
  height,
  className,
  badge
}: {
  children: ReactNode
  label: string
  position: Position
  target: Position
  width: number
  height: number
  className: string
  badge?: ReactNode
}) {
  const controls = useRef<Orbit>(null)
  const hint = useId()
  const touch = useSyncExternalStore(subscribeToPointer, hasTouchPointer)
  const [rotating, setRotating] = useState(false)
  const active = !touch || rotating
  const fallback = (
    <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-slate-200">
      This 3D view requires WebGL.
    </p>
  )

  function moveCamera(event: KeyboardEvent<HTMLElement>) {
    const orbit = controls.current
    if (!orbit || event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return

    const turn = Math.PI / 12
    switch (event.key) {
      case 'ArrowLeft':
        orbit.setAzimuthalAngle(orbit.getAzimuthalAngle() + turn)
        break
      case 'ArrowRight':
        orbit.setAzimuthalAngle(orbit.getAzimuthalAngle() - turn)
        break
      case 'ArrowUp':
        orbit.setPolarAngle(orbit.getPolarAngle() + turn)
        break
      case 'ArrowDown':
        orbit.setPolarAngle(orbit.getPolarAngle() - turn)
        break
      case '+':
      case '=':
      case '-': {
        const camera = orbit.object
        if (!(camera instanceof OrthographicCamera)) return
        const factor = event.key === '-' ? 1 / 1.15 : 1.15
        camera.zoom = MathUtils.clamp(camera.zoom * factor, orbit.minZoom, orbit.maxZoom)
        camera.updateProjectionMatrix()
        orbit.dispatchEvent({ type: 'change', target: orbit })
        break
      }
      default:
        return
    }
    event.preventDefault()
  }

  return (
    <SceneBoundary
      fallback={
        <figure className={`scene relative isolate overflow-hidden ${className}`} aria-label={label}>
          {fallback}
        </figure>
      }
    >
      <figure
        className={`scene relative isolate overflow-hidden focus-visible:outline-offset-[-4px] focus-visible:outline-[#96e9ff] ${className}`}
        aria-label={label}
        aria-describedby={hint}
        onKeyDown={moveCamera}
        tabIndex={active ? 0 : undefined}
      >
        <Canvas
          orthographic
          camera={{ position: [...position], near: 0.1, far: 100 }}
          dpr={[1, 1.5]}
          frameloop="demand"
          fallback={fallback}
          aria-hidden="true"
        >
          <SceneCamera
            width={width}
            height={height}
            target={target}
            controls={controls}
            active={active}
            touch={touch}
          />
          <ambientLight intensity={0.75} />
          <directionalLight position={[-4, 9, 7]} intensity={2.8} color="#e0ecff" />
          <directionalLight position={[8, 3, -5]} intensity={2} color="#7667ff" />
          <gridHelper args={[38, 34, '#303967', '#303967']} position={[0, -0.05, 0]} />
          {children}
        </Canvas>
        {badge && <div className="pointer-events-none absolute top-4 left-4">{badge}</div>}
        <figcaption id={hint} className="pointer-events-none absolute right-4 bottom-4">
          {touch ? (
            <button
              className="pointer-events-auto flex min-h-10 items-center gap-2 rounded-lg border border-white/20 bg-[#12162c] px-3 text-xs font-semibold text-white"
              type="button"
              onClick={() => setRotating((value) => !value)}
            >
              <Move3D size={15} aria-hidden="true" />
              {rotating ? 'Done rotating' : 'Rotate scene'}
            </button>
          ) : (
            <span className="flex items-center gap-2 rounded-lg bg-[#12162c]/85 px-3 py-2 text-xs font-medium text-slate-200">
              <Move3D size={15} aria-hidden="true" />
              Drag or use arrow keys to rotate<span className="sr-only">. Use plus or minus to zoom.</span>
            </span>
          )}
        </figcaption>
      </figure>
    </SceneBoundary>
  )
}
