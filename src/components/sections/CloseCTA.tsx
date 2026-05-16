"use client"

import React from "react"
import { Button } from "@/components/ui/button"

export function CloseCTA() {
  return (
    <section className="relative overflow-hidden py-20 px-4 md:px-12 text-center bg-ink border-b border-border-subtle">
      {/* Decorative Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(232,160,32,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-[600px] mx-auto">
        <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-muted mb-4">
          The agent is waiting
        </span>
        <h2 className="font-serif text-5xl md:text-[64px] font-light text-cream leading-[1.05] tracking-[-0.02em] mb-4">
          Your next job is already<br />
          out there. <em className="italic text-amber">Let&apos;s find it.</em>
        </h2>
        <p className="text-[14px] text-muted leading-[1.7] mb-8 max-w-[380px] mx-auto">
          50,000 job seekers activated Pathfinder this month. The agent is ready. Your profile takes 3 minutes.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
          <Button variant="default">Build my profile — it&apos;s free →</Button>
          <Button variant="ghost">Watch a live demo</Button>
        </div>

        <div className="font-mono text-[9px] tracking-[0.1em] text-muted border border-border-subtle bg-ink-2 rounded-md px-5 py-4 inline-block mt-2">
          No credit card · First resume free · Cancel in one click
        </div>
      </div>
    </section>
  )
}