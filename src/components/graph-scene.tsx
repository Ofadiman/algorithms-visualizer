import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, OrthographicCamera, Quaternion, SRGBColorSpace, Vector3, type Sprite } from 'three'

import type { Graph, Position } from '../algorithms/graphs'
import type { SearchFrame } from '../algorithms/search'
import { Scene } from './scene'

export const graphColors = {
  default: '#6777a7',
  frontier: '#ffc26e',
  visited: '#5ea2ff',
  active: '#bda4ff',
  start: '#60ead7',
  goal: '#ffa8d7',
  path: '#72f1a9'
}

const up = new Vector3(0, 1, 0)

function makeLabel(text: string, color: string, secondColor?: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 96
  canvas.height = 80

  const context = canvas.getContext('2d')!
  context.beginPath()
  context.roundRect(3, 3, 90, 74, 18)
  context.fillStyle = '#171d37'
  context.fill()
  const border = context.createLinearGradient(0, 0, canvas.width, 0)
  border.addColorStop(0.5, color)
  border.addColorStop(0.5, secondColor ?? color)
  context.strokeStyle = border
  context.lineWidth = 4
  context.stroke()
  context.fillStyle = '#f3f6ff'
  context.font = 'bold 42px system-ui'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(text, 48, 42)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function GraphLabel({
  text,
  color,
  secondColor,
  position,
  size
}: {
  text: string
  color: string
  secondColor?: string
  position: Position
  size: number
}) {
  const sprite = useRef<Sprite>(null)
  const texture = useMemo(() => makeLabel(text, color, secondColor), [text, color, secondColor])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ camera }) => {
    if (sprite.current && camera instanceof OrthographicCamera) {
      const labelWidth = size / Math.max(camera.zoom, 36)
      sprite.current.scale.set(labelWidth, labelWidth * (80 / 96), 1)
    }
  })

  return (
    <sprite ref={sprite} position={[...position]} renderOrder={10}>
      <spriteMaterial map={texture} transparent depthTest={false} depthWrite={false} toneMapped={false} />
    </sprite>
  )
}

function Edge({ from, to, weight, onPath }: { from: Position; to: Position; weight: number; onPath: boolean }) {
  const start = new Vector3(...from)
  const end = new Vector3(...to)
  const direction = end.clone().sub(start)
  const midpoint = start.clone().lerp(end, 0.5)
  const rotation = new Quaternion().setFromUnitVectors(up, direction.clone().normalize())
  const radius = onPath ? 0.065 : 0.025
  const color = onPath ? graphColors.path : '#6977a4'

  return (
    <>
      <mesh position={midpoint} quaternion={rotation}>
        <cylinderGeometry args={[radius, radius, direction.length(), 10]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <GraphLabel
        text={String(weight)}
        color={color}
        position={[midpoint.x, midpoint.y + 0.16, midpoint.z]}
        size={21}
      />
    </>
  )
}

export function GraphScene({
  graph,
  start,
  goal,
  frame
}: {
  graph: Graph
  start: string
  goal: string
  frame: SearchFrame
}) {
  const positions = new Map(graph.nodes.map(({ id, position }) => [id, position]))

  function nodeColor(id: string) {
    if (frame.path.includes(id)) return graphColors.path
    if (id === frame.active) return graphColors.active
    if (frame.frontier.includes(id)) return graphColors.frontier
    if (frame.visited.includes(id)) return graphColors.visited
    return graphColors.default
  }

  function isPathEdge(from: string, to: string) {
    return frame.path.some(
      (id, index) => (id === from && frame.path[index + 1] === to) || (id === to && frame.path[index + 1] === from)
    )
  }

  return (
    <Scene
      label="3D weighted node and edge graph"
      position={[1.5, 10, 11]}
      target={[0, 0.4, 0]}
      width={11}
      height={6.7}
      className="h-[19rem] sm:h-[26rem]"
    >
      {graph.edges.map(({ from, to, weight }) => (
        <Edge
          key={`${from}-${to}`}
          from={positions.get(from)!}
          to={positions.get(to)!}
          weight={weight}
          onPath={isPathEdge(from, to)}
        />
      ))}
      {graph.nodes.map(({ id, position }) => {
        const color = nodeColor(id)
        const focused = id === start || id === goal || id === frame.active || frame.path.includes(id)
        return (
          <group key={id} position={[...position]}>
            <mesh>
              <sphereGeometry args={[focused ? 0.34 : 0.27, 28, 18]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.16} roughness={0.38} />
            </mesh>
            <GraphLabel
              text={id}
              color={id === start ? graphColors.start : id === goal ? graphColors.goal : color}
              secondColor={id === start && id === goal ? graphColors.goal : undefined}
              position={[0, 0.62, 0]}
              size={26}
            />
          </group>
        )
      })}
    </Scene>
  )
}
