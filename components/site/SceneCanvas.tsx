"use client";

import { useState, type ReactNode, type RefObject } from "react";
import { Canvas, type CameraProps, type GLProps, type RootState } from "@react-three/fiber";
import { WebGLRenderer, type WebGLRendererParameters } from "three";

interface SceneCanvasProps {
  active: boolean;
  camera: CameraProps;
  eventSource?: RefObject<HTMLElement>;
  onReady?: () => void;
  children: ReactNode;
}

const createRenderer: GLProps = (defaults) => {
  const renderer = new WebGLRenderer({ ...(defaults as WebGLRendererParameters), antialias: true, alpha: true, powerPreference: "high-performance" });
  // The check makes the browser wait for every shader, so keep it for development only.
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  return renderer;
};

/** Shared canvas. Shaders compile in the background first, so the page never freezes on the first frame. */
export default function SceneCanvas({ active, camera, eventSource, onReady, children }: SceneCanvasProps) {
  const [compiled, setCompiled] = useState(false);
  const [maxDpr] = useState(() => (window.innerWidth < 720 ? 1.5 : 1.75));

  const onCreated = ({ gl, scene, camera: view }: RootState) => {
    const start = () => {
      setCompiled(true);
      onReady?.();
    };
    // If background compiling fails, start anyway and let the first frame compile them.
    gl.compileAsync(scene, view).then(start, start);
  };

  return (
    <Canvas
      flat // tone mapping washes the taxi yellow out
      dpr={[1, maxDpr]}
      camera={camera}
      gl={createRenderer}
      frameloop={active && compiled ? "always" : "never"}
      eventSource={eventSource}
      eventPrefix={eventSource ? "client" : "offset"}
      onCreated={onCreated}
      aria-hidden="true"
    >
      {children}
    </Canvas>
  );
}
