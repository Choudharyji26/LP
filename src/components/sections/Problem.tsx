"use client"

import React, { useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"

export function Problem() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" })
  const [hours, setHours] = useState(0)

  useEffect(() => {
    if (isInView) {
      const start = 0
      const end = 4.2
      const duration = 1500 // ms
      const startTime = performance.now()

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        // easeOutQuad
        const easeProgress = progress * (2 - progress)

        setHours(start + (end - start) * easeProgress)

        if (progress < 1) {
          requestAnimationFrame(updateCounter)
        } else {
          setHours(end)
        }
      }

      requestAnimationFrame(updateCounter)
    }
  }, [isInView])

  return (
    <section className="py-16 md:py-24 px-4 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-ink">
      <div className="order-2 lg:order-1">
        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-amber mb-6">
          The problem
        </span>
        <h2 className="font-serif text-[40px] font-light text-cream leading-[1.1] mb-4">
          Job search in 2026 is<br />
          <em className="italic text-cream-3">broken by design.</em>
        </h2>
        <div className="text-[13px] text-muted leading-[1.75] mb-5 max-w-[380px] space-y-4">
          <p>
            The average job seeker applies to 100+ positions manually. 72% of applications are never read by a human. The system is designed to tire you out before you ever get a callback.
          </p>
          <p>
            And yet, the tools built to &quot;help&quot; you are still spreadsheets with an AI veneer.
          </p>
        </div>
        <Button variant="monoLink">See how we fix it ↓</Button>
      </div>

      <div className="order-1 lg:order-2" ref={ref}>
        <motion.div
          className="bg-ink-2 border border-border-subtle rounded-lg p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="font-mono text-[9px] text-muted tracking-[0.12em] uppercase mb-3">
            ↳ The average job seeker&apos;s browser
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            <div className="bg-ink-3 border border-border-mid rounded-[3px] px-2 py-1 font-mono text-[9px] text-cream-3">LinkedIn (47)</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60">Greenhouse (3)</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60">Ashby (2)</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60">Resume v14.docx</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60">Cover Letter...</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60">Salary calc</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60">Interview prep</div>
            <div className="bg-ink-3 border border-border-subtle rounded-[3px] px-2 py-1 font-mono text-[9px] text-muted opacity-60 -rotate-2 origin-left scale-[1.02]">Job tracker sheet</div>
          </div>

          <div className="p-4 text-center">
            <div className="font-serif text-[44px] font-light text-cream-3 leading-none mb-1">
              {hours.toFixed(1)} hrs
            </div>
            <div className="text-[11px] text-muted">spent per application on average</div>
          </div>
        </motion.div>

        <motion.div
          className="mt-3 border border-border-subtle rounded-md overflow-hidden bg-ink"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div className="flex items-start gap-2.5 px-4 py-3 border-b border-border-subtle last:border-b-0">
            <div className="w-[18px] h-[18px] rounded-full bg-[rgba(244,239,230,0.06)] flex items-center justify-center text-[9px] shrink-0 mt-[1px]">✕</div>
            <div className="text-xs text-cream-3 leading-[1.5]">Hours lost to manual copy-paste across dozens of ATS portals</div>
          </div>
          <div className="flex items-start gap-2.5 px-4 py-3 border-b border-border-subtle last:border-b-0">
            <div className="w-[18px] h-[18px] rounded-full bg-[rgba(244,239,230,0.06)] flex items-center justify-center text-[9px] shrink-0 mt-[1px]">✕</div>
            <div className="text-xs text-cream-3 leading-[1.5]">Generic resumes that fail ATS filters before a human sees them</div>
          </div>
          <div className="flex items-start gap-2.5 px-4 py-3 border-b border-border-subtle last:border-b-0">
            <div className="w-[18px] h-[18px] rounded-full bg-[rgba(244,239,230,0.06)] flex items-center justify-center text-[9px] shrink-0 mt-[1px]">✕</div>
            <div className="text-xs text-cream-3 leading-[1.5]">No visibility into where applications stand — ghosted into silence</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}