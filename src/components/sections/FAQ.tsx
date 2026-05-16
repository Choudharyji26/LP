"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface FaqItemProps {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}

function FaqItem({ question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div className="py-4 border-b border-border-subtle overflow-hidden">
      <button
        className="w-full text-left font-sans text-[13px] font-bold text-cream mb-1.5 flex justify-between items-start gap-2.5 outline-none"
        onClick={onClick}
      >
        <span>{question}</span>
        <motion.span
          className="text-amber text-[14px] shrink-0 font-mono"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          ↓
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
          >
            <div className="text-[12px] text-muted leading-[1.7] pt-1 pb-2">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      q: "Won't AI applications look generic?",
      a: "Pathfinder's resume tailoring is semantic, not template-based. It rewrites bullets using your actual achievements — adding metrics and keywords specific to each job. Recruiters cannot detect the difference."
    },
    {
      q: "What if I apply somewhere I don't want?",
      a: "You retain full control over your target list. Pathfinder only applies to companies and roles that match your explicit criteria and salary floor. You can also blocklist specific companies."
    },
    {
      q: "Does it work for every ATS platform?",
      a: "Pathfinder supports over 40+ major ATS platforms natively, including Greenhouse, Ashby, Lever, Workday, and iCIMS. For bespoke systems, it alerts you for manual review."
    },
    {
      q: "Can it handle executive or specialised roles?",
      a: "Yes. The Accelerate tier is specifically designed for Staff/Principal engineering roles, Director-level positions, and executive searches, involving human-in-the-loop review."
    },
    {
      q: "What happens to my data if I cancel?",
      a: "Your data is purged completely within 30 seconds of cancellation. We hold zero retention rights to your professional history or application data."
    },
    {
      q: "Is there a free tier or trial?",
      a: "Yes. The Free tier allows you to build your profile, use the ATS match scorer, and submit up to 5 auto-applications per week forever, with no credit card required."
    }
  ]

  return (
    <section className="py-14 px-4 md:px-12 bg-ink-2 border-y border-border-subtle">
      <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-amber mb-6">
        Common questions
      </span>
      <h2 className="font-serif text-[40px] font-light text-cream mb-8">
        Everything you&apos;re about to ask.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
        <div className="flex flex-col">
          {faqs.slice(0, 3).map((faq, idx) => (
            <FaqItem
              key={idx}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>
        <div className="flex flex-col">
          {faqs.slice(3, 6).map((faq, idx) => {
            const actualIndex = idx + 3
            return (
              <FaqItem
                key={actualIndex}
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === actualIndex}
                onClick={() => setOpenIndex(openIndex === actualIndex ? null : actualIndex)}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}