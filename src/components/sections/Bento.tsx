"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { AtsRing } from "@/components/ui/ats-ring"

export function Bento() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  }

  return (
    <section className="bg-ink border-b border-border-subtle">
      <div className="px-4 md:px-10 lg:px-16 pt-16 pb-8">
        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-amber mb-6">
          What the agent does
        </span>
        <h2 className="font-serif text-[40px] font-light text-cream mb-2 leading-[1.1]">
          One agent. Every<br />
          <em className="italic text-amber">step of your search.</em>
        </h2>
        <p className="text-[14px] text-muted max-w-[440px] leading-[1.7]">
          From first scan to signed offer — Pathfinder handles the grind so you can focus on the conversations that matter.
        </p>
      </div>

      <motion.div
        className="px-4 md:px-10 lg:px-16 pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Card 1: Large Primary */}
        <motion.div
          variants={itemVariants}
          className="bg-ink-2 border border-border-subtle rounded-lg p-6 relative overflow-hidden md:col-span-2"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber" />
          <div className="w-8 h-8 rounded-md bg-ink-3 border border-border-subtle flex items-center justify-center text-[14px] mb-3">🤖</div>
          <h3 className="font-sans text-[14px] font-bold text-cream mb-1.5">Autonomous Auto-Apply</h3>
          <p className="text-[12px] text-muted leading-[1.6]">
            Pathfinder scans new listings every 15 minutes, scores ATS match, tailors your resume per role, and submits — without you lifting a finger.
          </p>
          <div className="bg-ink-3 border border-border-subtle rounded-md p-3 mt-3 flex flex-wrap gap-1.5">
            {["Greenhouse", "Ashby", "Lever", "Workday", "iCIMS", "SAP SF", "SmartRecruiters", "+34 more"].map((pin, i) => (
              <div key={i} className="font-mono text-[8px] tracking-[0.08em] text-amber bg-amber-dim border border-[rgba(232,160,32,0.15)] px-1.5 py-0.5 rounded-[2px] flex items-center gap-[3px]">
                <span className="text-[6px] opacity-70">▲</span> {pin}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Card 2: ATS Match Scoring */}
        <motion.div
          variants={itemVariants}
          className="bg-ink-2 border border-border-subtle rounded-lg p-6 relative overflow-hidden"
        >
          <div className="w-8 h-8 rounded-md bg-ink-3 border border-border-subtle flex items-center justify-center text-[14px] mb-3">📊</div>
          <h3 className="font-sans text-[14px] font-bold text-cream mb-1.5">ATS Match Scoring</h3>
          <p className="text-[12px] text-muted leading-[1.6]">
            Every job is scored against your profile before applying. Only strong matches go through.
          </p>
          <div className="bg-ink-3 border border-border-subtle rounded-md p-3 mt-3 flex items-center gap-4">
            <AtsRing score={91} label="STRONG" />
            <div className="font-mono text-[10px] text-muted leading-[1.8]">
              Amber: 70%+<br/>
              Lime: 50–70%<br/>
              Skip: below 50%
            </div>
          </div>
        </motion.div>

        {/* Card 3: Tall Secondary */}
        <motion.div
          variants={itemVariants}
          className="bg-ink-2 border border-border-subtle rounded-lg p-6 relative overflow-hidden flex flex-col lg:row-span-2 lg:col-start-3 lg:row-start-1"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-lime" />
          <div className="w-8 h-8 rounded-md bg-ink-3 border border-border-subtle flex items-center justify-center text-[14px] mb-3">🎤</div>
          <h3 className="font-sans text-[14px] font-bold text-cream mb-1.5">24/7 Interview Coach</h3>
          <p className="text-[12px] text-muted leading-[1.6]">
            AI-powered coaching with role-specific questions, STAR framework prompts, and real-time answer feedback. Available at 2am the night before your interview.
          </p>

          <div className="mt-auto pt-6">
            <div className="font-serif text-[36px] font-light text-lime leading-none mt-1.5">4.8★</div>
            <div className="font-mono text-[9px] text-muted mt-1 tracking-[0.08em] uppercase">average coaching rating</div>

            <div className="bg-ink-3 border border-border-subtle rounded-md p-3 mt-3">
              <div className="font-mono text-[9px] text-lime mb-2 tracking-[0.08em] uppercase">Recent prep sessions</div>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between font-mono text-[9px]">
                  <span className="text-muted">Product sense Q</span><span className="text-lime">Strong</span>
                </div>
                <div className="flex justify-between font-mono text-[9px]">
                  <span className="text-muted">System design</span><span className="text-amber">Needs work</span>
                </div>
                <div className="flex justify-between font-mono text-[9px]">
                  <span className="text-muted">Behavioral / STAR</span><span className="text-lime">Strong</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Resume Builder */}
        <motion.div
          variants={itemVariants}
          className="bg-ink-2 border border-border-subtle rounded-lg p-6 relative overflow-hidden"
        >
          <div className="w-8 h-8 rounded-md bg-ink-3 border border-border-subtle flex items-center justify-center text-[14px] mb-3">📝</div>
          <h3 className="font-sans text-[14px] font-bold text-cream mb-1.5">AI Resume Builder</h3>
          <p className="text-[12px] text-muted leading-[1.6]">
            Semantic bullet rewriting using your real achievements. Each version is unique to the role.
          </p>
          <div className="bg-ink-3 border border-border-subtle rounded-md p-3 mt-3">
            <div className="flex items-end gap-[2px] h-[32px]">
              <div className="flex-1 bg-amber rounded-sm h-[60%]" />
              <div className="flex-1 bg-amber rounded-sm h-[80%]" />
              <div className="flex-1 bg-amber rounded-sm h-[100%]" />
              <div className="flex-1 bg-border-mid rounded-sm h-[40%]" />
              <div className="flex-1 bg-amber rounded-sm h-[90%]" />
              <div className="flex-1 bg-border-mid rounded-sm h-[30%]" />
              <div className="flex-1 bg-amber rounded-sm h-[70%]" />
              <div className="flex-1 bg-amber rounded-sm h-[85%]" />
            </div>
          </div>
        </motion.div>

        {/* Card 5: Salary Intelligence */}
        <motion.div
          variants={itemVariants}
          className="bg-ink-2 border border-border-subtle rounded-lg p-6 relative overflow-hidden"
        >
          <div className="w-8 h-8 rounded-md bg-ink-3 border border-border-subtle flex items-center justify-center text-[14px] mb-3">💰</div>
          <h3 className="font-sans text-[14px] font-bold text-cream mb-1.5">Salary Intelligence</h3>
          <p className="text-[12px] text-muted leading-[1.6]">
            Real-time comp data by role, seniority, and location. Know your number before the offer.
          </p>
          <div className="font-serif text-[36px] font-light text-lime leading-none mt-4">$195k</div>
          <div className="font-mono text-[9px] text-muted mt-1 tracking-[0.08em] uppercase">median · SF · Sr. PM</div>
        </motion.div>

        {/* Card 6: Application CRM */}
        <motion.div
          variants={itemVariants}
          className="bg-ink-2 border border-border-subtle rounded-lg p-6 relative overflow-hidden"
        >
          <div className="w-8 h-8 rounded-md bg-ink-3 border border-border-subtle flex items-center justify-center text-[14px] mb-3">📈</div>
          <h3 className="font-sans text-[14px] font-bold text-cream mb-1.5">Application CRM</h3>
          <p className="text-[12px] text-muted leading-[1.6]">
            Full pipeline view of every application — status, next steps, and follow-up reminders built in.
          </p>
          <div className="bg-ink-3 border border-border-subtle rounded-md p-3 mt-3 flex flex-col gap-1">
            <div className="flex items-center justify-between py-1 border-b border-border-subtle">
              <div className="text-xs text-cream-3">Stripe · Staff PM</div>
              <Badge variant="applied" showDot dotPulse={false} className="text-[8px] px-1.5 py-0.5">Applied</Badge>
            </div>
            <div className="flex items-center justify-between py-1">
              <div className="text-xs text-cream-3">Linear · Design</div>
              <Badge variant="interview" showDot dotPulse className="text-[8px] px-1.5 py-0.5">Interview</Badge>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  )
}