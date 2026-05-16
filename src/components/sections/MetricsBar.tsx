"use client"

import React, { useState, useEffect, useRef } from "react"
import { useInView } from "framer-motion"

export function MetricsBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px 0px" })

  const [min, setMin] = useState(0)
  const [interviews, setInterviews] = useState(0)
  const [ats, setAts] = useState(0)

  useEffect(() => {
    if (isInView) {
      const startTime = performance.now()

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime

        // 4 min animation (800ms)
        const progress1 = Math.min(elapsed / 800, 1)
        const ease1 = progress1 * (2 - progress1)
        setMin(4 * ease1)

        // 3.8x animation (900ms)
        const progress2 = Math.min(elapsed / 900, 1)
        const ease2 = progress2 * (2 - progress2)
        setInterviews(3.8 * ease2)

        // 40+ animation (700ms)
        const progress3 = Math.min(elapsed / 700, 1)
        const ease3 = progress3 * (2 - progress3)
        setAts(40 * ease3)

        if (elapsed < 900) {
          requestAnimationFrame(animate)
        } else {
          setMin(4)
          setInterviews(3.8)
          setAts(40)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [isInView])

  return (
    <section
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-3 bg-ink-2 border-y border-border-subtle"
    >
      <div className="py-9 px-12 md:border-r border-b md:border-b-0 border-border-subtle text-center flex flex-col items-center justify-center">
        <div className="font-serif text-5xl font-light text-amber leading-none mb-2">
          {Math.floor(min)} <span className="text-2xl">min</span>
        </div>
        <div className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase">vs 4.2 hrs manual</div>
        <div className="text-[13px] text-cream-3 mt-1.5">Per application</div>
      </div>

      <div className="py-9 px-12 md:border-r border-b md:border-b-0 border-border-subtle text-center flex flex-col items-center justify-center">
        <div className="font-serif text-5xl font-light text-lime leading-none mb-2">
          {interviews.toFixed(1)}×
        </div>
        <div className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase">More interviews</div>
        <div className="text-[13px] text-cream-3 mt-1.5">In week one</div>
      </div>

      <div className="py-9 px-12 text-center flex flex-col items-center justify-center">
        <div className="font-serif text-5xl font-light text-cream leading-none mb-2">
          {Math.floor(ats)}<span className="text-2xl">+</span>
        </div>
        <div className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase">ATS systems</div>
        <div className="text-[13px] text-cream-3 mt-1.5">Greenhouse, Ashby, Lever…</div>
      </div>
    </section>
  )
}