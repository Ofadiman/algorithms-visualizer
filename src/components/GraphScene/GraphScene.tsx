import { Scene } from "../Scene/Scene";
import { GraphEdge } from "../GraphEdge/GraphEdge";
import { GraphLabel } from "../GraphLabel/GraphLabel";
import { graphColors } from "./GraphScene.constants";
import { messages } from "./GraphScene.i18n";
import type { GraphSceneProps } from "./GraphScene.types";

export function GraphScene({ graph, start, goal, frame }: GraphSceneProps) {
  const positions = new Map(graph.nodes.map(({ id, position }) => [id, position]));

  function nodeColor(id: string) {
    if (frame.path.includes(id)) return graphColors.path;
    if (id === frame.active) return graphColors.active;
    if (frame.frontier.includes(id)) return graphColors.frontier;
    if (frame.visited.includes(id)) return graphColors.visited;
    return graphColors.default;
  }

  function isPathEdge(from: string, to: string) {
    return frame.path.some(
      (id, index) =>
        (id === from && frame.path[index + 1] === to) ||
        (id === to && frame.path[index + 1] === from),
    );
  }

  return (
    <Scene
      label={messages.label}
      position={[1.5, 10, 11]}
      target={[0, 0.4, 0]}
      width={11}
      height={6.7}
      className="h-[19rem] sm:h-[26rem]"
    >
      {graph.edges.map(({ from, to, weight }) => (
        <GraphEdge
          key={`${from}-${to}`}
          from={positions.get(from)!}
          to={positions.get(to)!}
          weight={weight}
          onPath={isPathEdge(from, to)}
        />
      ))}
      {graph.nodes.map(({ id, position }) => {
        const color = nodeColor(id);
        const focused =
          id === start || id === goal || id === frame.active || frame.path.includes(id);
        return (
          <group key={id} position={[...position]}>
            <mesh>
              <sphereGeometry args={[focused ? 0.34 : 0.27, 28, 18]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.16}
                roughness={0.38}
              />
            </mesh>
            <GraphLabel
              text={id}
              color={id === start ? graphColors.start : id === goal ? graphColors.goal : color}
              secondColor={id === start && id === goal ? graphColors.goal : undefined}
              position={[0, 0.62, 0]}
              size={26}
            />
          </group>
        );
      })}
    </Scene>
  );
}
