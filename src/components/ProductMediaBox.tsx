"use client";

import React, { useState } from "react";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import type { SceneVariant } from "@/data/nakshatraData";

interface ProductMediaBoxProps {
  name: string;
  scene: SceneVariant;
  images: string[];
}

/**
 * Consistent Photo-first presentation across all 4 product cards.
 * Every card provides a View 3D / View Photo toggle to inspect the live interactive Three.js model.
 */
export default function ProductMediaBox({ name, scene, images }: ProductMediaBoxProps) {
  const hasPhoto = images.length > 0;
  const [viewMode, setViewMode] = useState<"photo" | "3d">(hasPhoto ? "photo" : "3d");

  return (
    <div className="aspect-video w-full bg-surface-container overflow-hidden relative border-b border-outline-variant">
      {viewMode === "photo" && hasPhoto ? (
        <div className="w-full h-full bg-surface-container overflow-hidden">
          <img
            src={images[0]}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <Electrical3DCanvas
          variant={scene}
          interactive={true}
          label={`${name} interactive 3D equipment model`}
        />
      )}

      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
        {hasPhoto ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setViewMode((prev) => (prev === "photo" ? "3d" : "photo"));
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-primary text-on-primary font-label text-label-sm hover:bg-[#0D253B] transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              {viewMode === "photo" ? "view_in_ar" : "photo_camera"}
            </span>
            <span>{viewMode === "photo" ? "View 3D" : "View Photo"}</span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xs bg-surface/95 border border-outline-variant font-label text-label-sm text-primary pointer-events-none">
            <span className="material-symbols-outlined text-body-sm text-electrical-orange" aria-hidden="true">
              3d_rotation
            </span>
            <span>Interactive 3D</span>
          </span>
        )}
      </div>

      {viewMode === "3d" && (
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-xs bg-primary/90 text-on-primary font-label text-label-sm pointer-events-none">
          Drag to Rotate 3D
        </span>
      )}
    </div>
  );
}
