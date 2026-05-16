"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Terminal } from "@/components/ui/terminal"

export function Hero() {
  const [headlineWord, setHeadlineWord] = useState("applying")

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineWord((prev) => (prev === "applying." ? "getting hired." : "applying."))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-[88vh] grid grid-cols-1 lg:grid-cols-2 relative bg-ink overflow-hidden border-b border-border-subtle">
      {/* Left Column */}
      <div className="relative z-10 px-4 py-16 md:px-10 lg:px-16 flex flex-col justify-center">
        <motion.div
          className="flex items-center gap-2.5 mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.1 }}
        >
          <Badge variant="hero" showDot dotPulse={false}>Agent-powered · Now live</Badge>
          <Badge variant="tag">No credit card required</Badge>
        </motion.div>

        <motion.h1
          className="font-serif text-5xl md:text-6xl lg:text-[72px] font-light leading-[1.02] tracking-[-0.02em] text-cream mb-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          Stop{" "}
          <div className="relative inline-flex flex-col overflow-hidden align-top h-[1.1em]">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={headlineWord}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className={headlineWord === "getting hired." ? "italic text-amber" : "text-cream"}
              >
                {headlineWord}
              </motion.span>
            </AnimatePresence>
          </div>
          <br className="hidden md:block"/>
          {headlineWord === "getting hired." ? "" : <span className="invisible italic">getting hired.</span>}
        </motion.h1>

        <motion.p
          className="font-sans text-[15px] lg:text-[16px] text-cream-3 leading-[1.7] max-w-[440px] mb-7"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.34 }}
        >
          Pathfinder is your autonomous career agent. It reads jobs, tailors your resume, and submits applications — across every major ATS — while you focus on what actually matters.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-4 mb-9"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.42 }}
        >
          <Button variant="default">Build my profile free →</Button>
          <Button variant="ghost">Watch the agent in action</Button>
        </motion.div>

        <motion.div
          className="flex items-center gap-3 pt-6 border-t border-border-subtle"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.5 }}
        >
          <div className="flex">
            <div className="w-[30px] h-[30px] rounded-full border-2 border-ink flex items-center justify-center bg-lime font-mono text-[9px] font-medium text-ink -mr-2">SL</div>
            <div className="w-[30px] h-[30px] rounded-full border-2 border-ink flex items-center justify-center bg-amber font-mono text-[9px] font-medium text-ink -mr-2">MR</div>
            <div className="w-[30px] h-[30px] rounded-full border-2 border-ink flex items-center justify-center bg-[#8B8BFF] font-mono text-[9px] font-medium text-ink -mr-2">JK</div>
            <div className="w-[30px] h-[30px] rounded-full border-2 border-ink flex items-center justify-center bg-[#FF8B6B] font-mono text-[9px] font-medium text-ink">AT</div>
          </div>
          <div className="text-[11px] text-muted leading-[1.5]">
            Joined by <strong className="text-cream font-semibold">50,000+ job seekers</strong> this month.<br/>
            Avg. 3.8× more interviews in week one.
          </div>
        </motion.div>
      </div>

      {/* Right Column */}
      <div className="relative flex items-center justify-center bg-ink-2 lg:border-l border-border-subtle px-4 py-16 md:px-10 overflow-hidden">
        {/* Glow Background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(232,160,32,0.06) 0%, transparent 60%)" }}
        />

        <motion.div
          className="w-full max-w-[420px] relative z-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.38 }}
        >
          <div className="font-mono text-[8px] text-muted tracking-[0.12em] uppercase text-center mb-2.5">
            LIVE — Pathfinder agent · running
          </div>
          <Terminal />
          <div className="font-mono text-[8px] text-muted tracking-[0.1em] uppercase text-center mt-2.5">
            ↑ Live agent simulation — real output format
          </div>
        </motion.div>
      </div>
    </section>
  )
}