"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { SceneVariant } from "@/data/nakshatraData";
import { buildThreeScene } from "@/lib/threeScenes";

interface Electrical3DCanvasProps {
  variant: SceneVariant;
  interactive?: boolean;
  className?: string;
  label?: string;
}

export default function Electrical3DCanvas({
  variant,
  interactive = true,
  className = "",
  label,
}: Electrical3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, dragging: false, lastX: 0, lastY: 0, dragOffsetX: 0, dragOffsetY: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(Math.floor(rect.width), 320);
    const height = Math.max(Math.floor(rect.height), 180);

    let built: ReturnType<typeof buildThreeScene> | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envTexture: THREE.Texture | null = null;

    try {
      built = buildThreeScene(variant, width, height);
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.setSize(width, height, false);

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTexture = pmrem.fromScene(roomEnv, 0.04).texture;
      roomEnv.dispose();
      built.scene.environment = envTexture;
      built.scene.environmentIntensity = variant === "testing-bay" ? 0.8 : 0.9;
    } catch {
      setWebglFailed(true);
      return;
    }

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container || !renderer || !built) return;
      const r = container.getBoundingClientRect();
      const w = Math.max(Math.floor(r.width), 240);
      const h = Math.max(Math.floor(r.height), 150);
      built.camera.aspect = w / h;
      built.camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const startTime = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || !built || !renderer) return;

      const elapsed = Math.max(0, (now - startTime) * 0.001);
      const desiredX = pointerRef.current.targetX + pointerRef.current.dragOffsetX;
      const desiredY = pointerRef.current.targetY + pointerRef.current.dragOffsetY;
      pointerRef.current.x += (desiredX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (desiredY - pointerRef.current.y) * 0.08;

      built.update(elapsed, pointerRef.current.x, pointerRef.current.y);
      renderer.render(built.scene, built.camera);
    };

    // Paint initial frame immediately
    built.update(0, 0, 0);
    renderer.render(built.scene, built.camera);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      built?.dispose();
      envTexture?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
    };
  }, [variant]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pointerRef.current.dragging = true;
    pointerRef.current.lastX = e.clientX;
    pointerRef.current.lastY = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    pointerRef.current.dragging = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (pointerRef.current.dragging) {
      const dx = (e.clientX - pointerRef.current.lastX) / Math.max(rect.width, 1);
      const dy = (e.clientY - pointerRef.current.lastY) / Math.max(rect.height, 1);
      pointerRef.current.dragOffsetX += dx * 3.0;
      pointerRef.current.dragOffsetY = Math.max(-0.7, Math.min(0.7, pointerRef.current.dragOffsetY + dy * 1.6));
      pointerRef.current.lastX = e.clientX;
      pointerRef.current.lastY = e.clientY;
    } else {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.targetX = nx * 0.55;
      pointerRef.current.targetY = ny * 0.35;
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.dragging = false;
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full h-full overflow-hidden select-none ${interactive ? "touch-none cursor-grab active:cursor-grabbing" : ""} ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {webglFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-primary text-on-primary p-4">
          <span className="material-symbols-outlined text-headline-lg text-electrical-orange mb-2" aria-hidden="true">
            bolt
          </span>
          <span className="font-label text-label-md uppercase tracking-wider text-center">
            {label || "Nakshatra 3D Electrical Equipment"}
          </span>
        </div>
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
