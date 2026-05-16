"use client"

import React, { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface AtsRingProps {
  score: number
  label: string
  className?: string
}

export function AtsRing({ score, label, className }: AtsRingProps) {
  const [offset, setOffset] = useState(232.5) // Full circumference (2 * pi * 37)
  const isStrong = score >= 70

  useEffect(() => {
    // Animate stroke on mount
    const timeout = setTimeout(() => {
      const percentage = score / 100
      const dashoffset = 232.5 - (232.5 * percentage)
      setOffset(dashoffset)
    }, 100)

    return () => clearTimeout(timeout)
  }, [score])

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative w-[88px] h-[88px]">
        <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90">
          <circle
            cx="44" cy="44" r="37"
            fill="none"
            stroke="rgba(244,239,230,0.08)"
            strokeWidth="7"
          />
          <circle
            cx="44" cy="44" r="37"
            fill="none"
            stroke={isStrong ? "var(--color-amber)" : "var(--color-lime)"}
            strokeWidth="7"
            strokeDasharray="232.5"
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={cn("font-serif text-[26px] font-light leading-none", isStrong ? "text-cream" : "text-lime")}>
            {score}
          </div>
          <div className="font-mono text-[9px] text-muted">
            % match
          </div>
        </div>
      </div>
      <div className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase">
        {label}
      </div>
    </div>
  )
}