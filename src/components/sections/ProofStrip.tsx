"use client"

import React from "react"
import { motion } from "framer-motion"

export function ProofStrip() {
  const logos = [
    "Stripe",
    "Linear",
    "Notion",
    "Figma",
    "Vercel",
    "Anthropic",
    "Ramp",
    "Retool"
  ]

  return (
    <section className="h-[56px] border-b border-border-subtle bg-ink-2 px-4 md:px-12 flex items-center overflow-hidden">
      <div className="font-mono text-[9px] tracking-[0.16em] uppercase text-muted whitespace-nowrap mr-7 pr-7 border-r border-border-subtle shrink-0">
        Hired at
      </div>

      <div className="flex-1 flex overflow-hidden relative" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"}}>
        <motion.div
          className="flex items-center gap-9 pr-9"
          animate={{ x: "-50%" }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          style={{ width: "fit-content" }}
        >
          {/* Duplicate list twice for seamless loop */}
          {[...logos, ...logos, ...logos, ...logos].map((logo, idx) => (
            <div
              key={idx}
              className="font-sans text-[13px] font-bold tracking-[0.04em] text-muted opacity-50 whitespace-nowrap"
            >
              {logo}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}