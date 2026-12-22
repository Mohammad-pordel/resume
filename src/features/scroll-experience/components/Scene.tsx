"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import GlassComposition, { CAMERA, type AnimationRef } from "./GlassComposition";

function detectInitialConfig() {
  if (typeof window === "undefined") {
    return { mobile: false, lowSpec: false, maxDpr: 1 };
  }
  const mobile = window.innerWidth < 768;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency;
  const lowSpec = (typeof mem === "number" && mem <= 4) || (typeof cores === "number" && cores <= 4);
  const rawDpr = window.devicePixelRatio || 1;
  const cap = mobile ? (lowSpec ? 1.25 : 1.5) : lowSpec ? 1.5 : 1.75;
  return { mobile, lowSpec, maxDpr: Math.min(rawDpr, cap) };
}

export default function Scene({
  animationRef,
  active = true,
  reduceMotion = false,
  portraitSrc,
}: {
  animationRef: AnimationRef;
  active?: boolean;
  reduceMotion?: boolean;
  portraitSrc?: string;
}) {
  // Decided once: the WebGL context (and its antialiasing) can't change after creation.
  const [{ mobile, lowSpec, maxDpr }] = useState(detectInitialConfig);
  const [dpr, setDpr] = useState(maxDpr);
  const [tabVisible, setTabVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  // Pause rendering while the tab is hidden to save battery and GPU on mobile/desktop.
  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const shouldRender = active && tabVisible && !contextLost;

  return (
    <Canvas
      frameloop={shouldRender ? "always" : "never"}
      camera={{ position: [0, 0, CAMERA.z], fov: CAMERA.fov }}
      dpr={dpr}
      gl={{
        alpha: true,
        antialias: !mobile && !lowSpec,
        powerPreference: mobile || lowSpec ? "default" : "high-performance",
        stencil: false,
        depth: true,
        preserveDrawingBuffer: false,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const onLost = (e: Event) => {
          e.preventDefault();
          setContextLost(true);
        };
        const onRestored = () => {
          setContextLost(false);
        };
        canvas.addEventListener("webglcontextlost", onLost, false);
        canvas.addEventListener("webglcontextrestored", onRestored, false);
      }}
      style={{ background: "transparent" }}
    >
      {/* Adaptive resolution: scales DPR between 1 and maxDpr according to the measured frame rate. */}
      <PerformanceMonitor
        flipflops={3}
        bounds={() => [mobile ? 35 : 48, 60]}
        onChange={({ factor }) => setDpr(Math.round((1 + (maxDpr - 1) * factor) * 4) / 4)}
        onFallback={() => setDpr(1)}
      />
      <GlassComposition
        animationRef={animationRef}
        reduceMotion={reduceMotion}
        portraitSrc={portraitSrc}
        lowSpec={lowSpec}
      />
    </Canvas>
  );
}
