"use client"

import React, { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HowItWorks() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px 0px" })

  const steps = [
    {
      num: "01",
      title: "Build Profile",
      desc: "Upload your resume, set target roles, salary floor, and deal-breakers. Takes 3–4 minutes.",
      state: "active"
    },
    {
      num: "02",
      title: "Agent Activates",
      desc: "Pathfinder begins scanning listings every 15 minutes. Only applies to 70%+ ATS matches.",
      state: "active"
    },
    {
      num: "03",
      title: "Applications Fly",
      desc: "Resumes tailored per role. Submitted across 40+ ATS. You get a dashboard of everything sent.",
      state: "active"
    },
    {
      num: "04",
      title: "You Get Hired",
      desc: "Interview invites arrive. You show up prepared — interview coach handles the rest.",
      state: "ok"
    }
  ]

  return (
    <section className="bg-ink-2 border-b border-border-subtle py-16 px-4 md:px-12" ref={containerRef}>
      <div className="text-center md:text-left mb-10">
        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-amber mb-6">
          How it works
        </span>
        <h2 className="font-serif text-[40px] font-light text-cream leading-[1.1]">
          Four minutes to activate.<br className="hidden md:block" />
          <em className="italic text-amber">Runs itself from there.</em>
        </h2>
      </div>

      <div className="relative mt-12 md:mt-16 mb-10">
        {/* Connector Line (Desktop) */}
        <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-[1px] -translate-x-[12px] translate-x-[12px] bg-ink-3">
          <motion.div
            className="absolute inset-0 origin-left"
            style={{ background: "linear-gradient(90deg, var(--color-amber) 0%, var(--color-lime) 100%)" }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        {/* Vertical Connector Line (Mobile) */}
        <div className="md:hidden absolute top-6 bottom-6 left-[24px] w-[1px] bg-ink-3 z-0">
          <motion.div
            className="absolute inset-0 origin-top"
            style={{ background: "linear-gradient(180deg, var(--color-amber) 0%, var(--color-lime) 100%)" }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0 relative z-10">
          {steps.map((step, idx) => (
            <div key={step.num} className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center px-0 md:px-3">
              <motion.div
                className={cn(
                  "w-12 h-12 rounded-full border-2 flex items-center justify-center font-mono text-[13px] shrink-0 mr-4 md:mr-0 md:mb-4 bg-ink transition-colors",
                  step.state === "active"
                    ? "border-amber bg-amber text-ink"
                    : step.state === "ok"
                      ? "border-lime bg-lime-dim text-lime"
                      : "border-border-mid text-amber"
                )}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.8 + (idx * 0.15), // Waits for line to draw
                  ease: [0.34, 1.56, 0.64, 1] // Springy
                }}
              >
                {step.num}
              </motion.div>
              <div>
                <motion.h4
                  className="font-sans text-[13px] font-bold text-cream mb-1.5 pt-1 md:pt-0"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: 0.8 + (idx * 0.15) + 0.1 }}
                >
                  {step.title}
                </motion.h4>
                <motion.p
                  className="text-[11px] text-muted leading-[1.6]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: 0.8 + (idx * 0.15) + 0.2 }}
                >
                  {step.desc}
                </motion.p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="text-center mt-12 md:mt-16"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 1.6 }}
      >
        <Button variant="default">Start your agent free →</Button>
        <div className="mt-3 font-mono text-[9px] tracking-[0.1em] text-muted uppercase">
          No credit card · Cancel anytime
        </div>
      </motion.div>
    </section>
  )
}