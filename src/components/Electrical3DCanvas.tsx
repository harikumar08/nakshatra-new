"use client";

import dynamic from "next/dynamic";
import type { SceneVariant } from "@/data/nakshatraData";

interface Electrical3DCanvasProps {
  variant: SceneVariant;
  interactive?: boolean;
  className?: string;
  label?: string;
}

const Electrical3DCanvasInner = dynamic(
  () => import("./Electrical3DCanvasInner"),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full h-full bg-[#051226] animate-pulse"
        aria-hidden="true"
      />
    ),
  }
);

export default function Electrical3DCanvas(props: Electrical3DCanvasProps) {
  return <Electrical3DCanvasInner {...props} />;
}
