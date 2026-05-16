"use client"

import React, { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"

export function Trust() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px 0px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column: Trust Info */}
      <div className="py-14 px-4 md:px-12 bg-ink">
        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-amber mb-6">
          Trust & security
        </span>
        <h2 className="font-serif text-4xl font-light text-cream mb-3.5 leading-[1.15]">
          Your career data stays yours.<br />Full stop.
        </h2>
        <p className="text-[13px] text-muted leading-[1.75] mb-5 max-w-[440px]">
          We never sell your profile data. Applications are submitted only to companies you&apos;ve approved. All credentials are end-to-end encrypted. Delete everything in one click.
        </p>
        <Button variant="monoLink">Read our Privacy Vault →</Button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-5">
          <div className="bg-ink-2 border border-border-subtle rounded-md p-3.5 flex items-start gap-2.5">
            <div className="w-[26px] h-[26px] rounded-md bg-lime-dim border border-[rgba(200,240,74,0.15)] flex items-center justify-center text-xs shrink-0">🔐</div>
            <div>
              <div className="font-sans text-[11px] font-bold text-cream mb-0.5">End-to-end encryption</div>
              <div className="text-[10px] text-muted leading-[1.5]">AES-256. At rest and in transit.</div>
            </div>
          </div>
          <div className="bg-ink-2 border border-border-subtle rounded-md p-3.5 flex items-start gap-2.5">
            <div className="w-[26px] h-[26px] rounded-md bg-lime-dim border border-[rgba(200,240,74,0.15)] flex items-center justify-center text-xs shrink-0">🚫</div>
            <div>
              <div className="font-sans text-[11px] font-bold text-cream mb-0.5">Zero data selling</div>
              <div className="text-[10px] text-muted leading-[1.5]">Never shared with third parties.</div>
            </div>
          </div>
          <div className="bg-ink-2 border border-border-subtle rounded-md p-3.5 flex items-start gap-2.5">
            <div className="w-[26px] h-[26px] rounded-md bg-lime-dim border border-[rgba(200,240,74,0.15)] flex items-center justify-center text-xs shrink-0">⚡</div>
            <div>
              <div className="font-sans text-[11px] font-bold text-cream mb-0.5">You-approved only</div>
              <div className="text-[10px] text-muted leading-[1.5]">Only applies to roles you greenlit.</div>
            </div>
          </div>
          <div className="bg-ink-2 border border-border-subtle rounded-md p-3.5 flex items-start gap-2.5">
            <div className="w-[26px] h-[26px] rounded-md bg-lime-dim border border-[rgba(200,240,74,0.15)] flex items-center justify-center text-xs shrink-0">🗑</div>
            <div>
              <div className="font-sans text-[11px] font-bold text-cream mb-0.5">One-click delete</div>
              <div className="text-[10px] text-muted leading-[1.5]">All data purged in under 30s.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Testimonials */}
      <div className="py-14 px-4 md:px-12 bg-ink-2 lg:border-l border-t lg:border-t-0 border-border-subtle" ref={containerRef}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="flex flex-col gap-2.5"
        >
          <motion.div variants={cardVariants} className="bg-ink border border-border-subtle rounded-md py-4 px-5">
            <div className="font-serif text-[15px] italic font-light text-cream-2 leading-[1.6] mb-3">
              &quot;Within 11 days of activating Pathfinder, I had interviews at Stripe, Linear, and Notion. I didn&apos;t write a single cover letter.&quot;
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center font-mono text-[9px] font-medium text-ink bg-lime">SC</div>
              <div>
                <div className="font-sans text-[11px] font-bold text-cream">Sarah Chen</div>
                <div className="font-mono text-[9px] text-muted tracking-[0.04em]">Senior PM · Now at Stripe</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="bg-ink border border-border-subtle rounded-md py-4 px-5">
            <div className="font-serif text-[15px] italic font-light text-cream-2 leading-[1.6] mb-3">
              &quot;I was skeptical. Three weeks later I had an offer $40k above my target. The ATS optimizer alone is worth the price.&quot;
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center font-mono text-[9px] font-medium text-ink bg-amber">MR</div>
              <div>
                <div className="font-sans text-[11px] font-bold text-cream">Marcus Reid</div>
                <div className="font-mono text-[9px] text-muted tracking-[0.04em]">Design Lead · Now at Figma</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="bg-ink border border-border-subtle rounded-md py-4 px-5">
            <div className="font-serif text-[15px] italic font-light text-cream-2 leading-[1.6] mb-3">
              &quot;Pathfinder basically ran my entire job search while I kept my existing job. The interview coach is ruthlessly good.&quot;
            </div>
            <div className="flex items-center gap-2">
              <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center font-mono text-[9px] font-medium text-ink bg-[#8B8BFF]">JK</div>
              <div>
                <div className="font-sans text-[11px] font-bold text-cream">Jamie Ko</div>
                <div className="font-mono text-[9px] text-muted tracking-[0.04em]">Software Engineer · Now at Vercel</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}