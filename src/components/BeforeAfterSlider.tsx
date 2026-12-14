"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  sliderAriaLabel: string;
  initialPosition?: number;
  priority?: boolean;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  sliderAriaLabel,
  initialPosition = 50,
  priority = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);

  return (
    <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#0c0f17]">
      {/* After image (full background) */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        priority={priority}
        sizes={
          priority
            ? "(max-width: 1024px) 100vw, 45vw"
            : "(max-width: 768px) 100vw, 50vw"
        }
        className="object-cover"
      />

      {/* Before image (clipped by slider position) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          priority={priority}
          sizes={
            priority
              ? "(max-width: 1024px) 100vw, 45vw"
              : "(max-width: 768px) 100vw, 50vw"
          }
          className="object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-bold tracking-wide text-slate-200 backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full border border-amber-400/40 bg-amber-400/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-slate-950 shadow-sm">
        {afterLabel}
      </span>

      {/* Divider line & handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-amber-400 shadow-[0_0_12px_rgba(245,166,35,0.8)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-300 bg-[#080a0f]/90 text-amber-300 shadow-lg">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Accessible native range input overlay for smooth touch, mouse, and keyboard dragging */}
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        aria-label={sliderAriaLabel}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
