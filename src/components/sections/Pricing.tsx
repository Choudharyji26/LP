"use client"

import React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Pricing() {
  return (
    <section className="bg-ink">
      <div className="pt-10 px-4 md:px-10 pb-0 md:pb-0">
        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-amber mb-6">
          Simple pricing
        </span>
        <h2 className="font-serif text-[40px] font-light text-cream mb-8 leading-[1.1]">
          One agent, three levels of <em className="italic text-amber">autonomy.</em>
        </h2>
      </div>

      {/* Grid container handles the 1px gap trick via bg-border-subtle */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] bg-border-subtle overflow-x-auto snap-x snap-mandatory hide-scrollbar">

        {/* Free Tier */}
        <div className="bg-ink p-8 md:px-7 md:py-8 snap-center min-w-[300px] flex flex-col">
          <div className="mb-4 h-[22px]"></div> {/* Spacer for alignment with featured tag */}
          <div className="font-sans text-[13px] font-bold tracking-[0.08em] uppercase text-cream mb-1.5">Free</div>
          <div className="font-serif text-[44px] font-light text-cream leading-none mb-1">
            <sup className="font-sans text-[18px] align-super mr-1">$</sup>0
          </div>
          <div className="font-mono text-[10px] text-muted tracking-[0.08em] mb-5">
            forever free · no card needed
          </div>

          <ul className="list-none flex flex-col gap-2 mb-8 flex-1">
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              1 AI-optimized resume
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              ATS match scoring
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              5 auto-applications/week
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Application tracker
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3 opacity-60">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-border-subtle text-muted">—</div>
              Unlimited auto-apply
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3 opacity-60">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-border-subtle text-muted">—</div>
              Interview coach
            </li>
          </ul>

          <Button variant="ghost" className="w-full">Start free</Button>
        </div>

        {/* Pro Tier (Featured) */}
        <div className="bg-ink-2 p-8 md:px-7 md:py-8 border-t-2 border-amber snap-center min-w-[300px] flex flex-col relative">
          <div className="mb-4 text-left">
            <Badge variant="priceTag" className="mb-0">Most popular</Badge>
          </div>
          <div className="font-sans text-[13px] font-bold tracking-[0.08em] uppercase text-cream mb-1.5">Pro</div>
          <div className="font-serif text-[44px] font-light text-cream leading-none mb-1">
            <sup className="font-sans text-[18px] align-super mr-1">$</sup>39
          </div>
          <div className="font-mono text-[10px] text-muted tracking-[0.08em] mb-5">
            per month · cancel anytime
          </div>

          <ul className="list-none flex flex-col gap-2 mb-8 flex-1">
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Unlimited AI resumes
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Unlimited auto-apply
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              ATS match intelligence
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              24/7 interview coach
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Salary intelligence
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Application CRM
            </li>
          </ul>

          <Button variant="default" className="w-full">Start Pro free →</Button>
        </div>

        {/* Accelerate Tier */}
        <div className="bg-ink p-8 md:px-7 md:py-8 snap-center min-w-[300px] flex flex-col">
          <div className="mb-4 h-[22px]"></div> {/* Spacer */}
          <div className="font-sans text-[13px] font-bold tracking-[0.08em] uppercase text-cream mb-1.5">Accelerate</div>
          <div className="font-serif text-[44px] font-light text-cream leading-none mb-1">
            <sup className="font-sans text-[18px] align-super mr-1">$</sup>99
          </div>
          <div className="font-mono text-[10px] text-muted tracking-[0.08em] mb-5">
            per month · senior roles
          </div>

          <ul className="list-none flex flex-col gap-2 mb-8 flex-1">
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Everything in Pro
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              White-glove onboarding
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Executive role prompting
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Human resume review
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Negotiation coaching
            </li>
            <li className="flex items-center gap-[7px] text-[12px] text-cream-3">
              <div className="w-[15px] h-[15px] rounded-full flex items-center justify-center text-[8px] shrink-0 bg-lime-dim text-lime border border-[rgba(200,240,74,0.2)]">✓</div>
              Dedicated success manager
            </li>
          </ul>

          <Button variant="ghost" className="w-full">Talk to us</Button>
        </div>

      </div>
    </section>
  )
}