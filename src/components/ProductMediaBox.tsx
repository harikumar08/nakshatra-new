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
 * Consistent 3D-first presentation across all 4 product cards.
 * Products with factory photographs provide a View Photo / View 3D switcher.
 */
export default function ProductMediaBox({ name, scene, images }: ProductMediaBoxProps) {
  const hasPhoto = images.length > 0;
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");

  return (
    <div className="aspect-video w-full bg-surface-container overflow-hidden relative border-b border-outline-variant">
      {viewMode === "photo" && hasPhoto ? (
        <div className="w-full h-full bg-surface flex items-center justify-center p-3">
          <img
            src={images[0]}
            alt={name}
            className="w-full h-full object-contain"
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
              setViewMode((prev) => (prev === "3d" ? "photo" : "3d"));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xs bg-primary text-on-primary font-label text-label-sm hover:opacity-90 transition-opacity shadow-sm"
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              {viewMode === "3d" ? "photo_camera" : "view_in_ar"}
            </span>
            <span>{viewMode === "3d" ? "View Photo" : "View 3D"}</span>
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
    </div>
  );
}
