import { Canvas } from "@react-three/fiber";
import { Move3D } from "lucide-react";
import { SceneBoundary } from "../SceneBoundary/SceneBoundary";
import { SceneCamera } from "../SceneCamera/SceneCamera";
import { useScene } from "./Scene.hooks";
import { messages } from "./Scene.i18n";
import type { SceneProps } from "./Scene.types";

export function Scene({
  children,
  label,
  position,
  target,
  width,
  height,
  className,
  badge,
}: SceneProps) {
  const { controls, hint, touch, rotating, setRotating, active, moveCamera } = useScene();
  const fallback = (
    <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-slate-200">
      {messages.webgl}
    </p>
  );

  return (
    <SceneBoundary
      fallback={
        <figure
          className={`scene relative isolate overflow-hidden ${className}`}
          aria-label={label}
        >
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
          <gridHelper args={[38, 34, "#303967", "#303967"]} position={[0, -0.05, 0]} />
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
              {rotating ? messages.doneRotating : messages.rotate}
            </button>
          ) : (
            <span className="flex items-center gap-2 rounded-lg bg-[#12162c]/85 px-3 py-2 text-xs font-medium text-slate-200">
              <Move3D size={15} aria-hidden="true" />
              {messages.rotateHint}
              <span className="sr-only">{messages.zoomHint}</span>
            </span>
          )}
        </figcaption>
      </figure>
    </SceneBoundary>
  );
}
