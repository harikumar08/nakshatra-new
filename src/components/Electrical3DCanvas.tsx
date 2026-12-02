"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { SceneVariant } from "@/data/nakshatraData";
import { buildThreeScene } from "@/lib/threeScenes";

/**
 * Shared single-renderer pool for card previews so we never exceed browser WebGL context limits,
 * while dedicated interactive canvases (Hero, Product Detail 3D Viewer) can use direct WebGL.
 */
let sharedRenderer: THREE.WebGLRenderer | null = null;

function getSharedRenderer(): THREE.WebGLRenderer | null {
  if (typeof window === "undefined") return null;
  if (sharedRenderer) return sharedRenderer;
  try {
    const offscreen = document.createElement("canvas");
    sharedRenderer = new THREE.WebGLRenderer({
      canvas: offscreen,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    sharedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    return sharedRenderer;
  } catch {
    return null;
  }
}

interface Electrical3DCanvasProps {
  variant: SceneVariant;
  mode?: "dedicated" | "shared";
  interactive?: boolean;
  className?: string;
  label?: string;
}

export default function Electrical3DCanvas({
  variant,
  mode = "shared",
  interactive = true,
  className = "",
  label,
}: Electrical3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(Math.floor(rect.width), 320);
    const height = Math.max(Math.floor(rect.height), 180);

    let built: ReturnType<typeof buildThreeScene> | null = null;
    let dedicatedRenderer: THREE.WebGLRenderer | null = null;

    try {
      built = buildThreeScene(variant, width, height);
      if (mode === "dedicated") {
        dedicatedRenderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });
        dedicatedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        dedicatedRenderer.setSize(width, height, false);
      } else {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }
    } catch {
      setWebglFailed(true);
      return;
    }

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container || !canvas || !built) return;
      const r = container.getBoundingClientRect();
      const w = Math.max(Math.floor(r.width), 240);
      const h = Math.max(Math.floor(r.height), 150);
      built.camera.aspect = w / h;
      built.camera.updateProjectionMatrix();
      if (dedicatedRenderer) {
        dedicatedRenderer.setSize(w, h, false);
      } else {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const startTime = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || !built) return;

      const elapsed = Math.max(0, (now - startTime) * 0.001);
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.08;
      built.update(elapsed, pointerRef.current.x, pointerRef.current.y);

      if (dedicatedRenderer) {
        dedicatedRenderer.render(built.scene, built.camera);
      } else {
        const renderer = getSharedRenderer();
        if (!renderer) return;
        const r = container.getBoundingClientRect();
        const w = Math.max(Math.floor(r.width), 240);
        const h = Math.max(Math.floor(r.height), 150);
        renderer.setSize(w, h, false);
        renderer.render(built.scene, built.camera);

        const ctx2d = canvas.getContext("2d");
        if (ctx2d) {
          ctx2d.clearRect(0, 0, canvas.width, canvas.height);
          ctx2d.drawImage(renderer.domElement, 0, 0, canvas.width, canvas.height);
        }
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      built?.dispose();
      dedicatedRenderer?.dispose();
    };
  }, [variant, mode]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.targetX = nx;
    pointerRef.current.targetY = ny;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {webglFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-primary text-on-primary p-4">
          <span className="material-symbols-outlined text-headline-lg text-electrical-orange mb-2" aria-hidden="true">
            bolt
          </span>
          <span className="font-label text-label-md uppercase tracking-wider">{label || "NAKSHATRA 3D Power System"}</span>
        </div>
      ) : (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
}
