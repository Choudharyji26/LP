"use client"

import React from "react"

export function Footer() {
  return (
    <footer className="bg-ink-2 pt-10 px-4 md:px-12 pb-7">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-border-subtle mb-5">

        {/* Brand Column */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 font-mono text-[12px] text-cream tracking-[0.1em] mb-2.5">
            <div className="w-[18px] h-[18px] bg-amber [clip-path:polygon(50%_0%,100%_100%,0%_100%)]" />
            PATHFINDER
          </div>
          <p className="text-[12px] text-muted leading-[1.7] max-w-[240px]">
            Your autonomous career agent. Working while you sleep since 2025. Built for serious job seekers who want results, not busywork.
          </p>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="font-sans text-[10px] font-bold tracking-[0.1em] uppercase text-cream-3 mb-3">Product</h4>
          <ul className="list-none flex flex-col gap-1.5">
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Auto-Apply Agent</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">AI Resume Builder</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">ATS Scorer</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Interview Coach</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Job Tracker</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-[10px] font-bold tracking-[0.1em] uppercase text-cream-3 mb-3">Resources</h4>
          <ul className="list-none flex flex-col gap-1.5">
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">ATS Template Library</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Salary Calculator</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Resume Checker</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Blog</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Privacy Vault</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-[10px] font-bold tracking-[0.1em] uppercase text-cream-3 mb-3">Company</h4>
          <ul className="list-none flex flex-col gap-1.5">
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">About</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Careers</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Press</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Affiliates</a></li>
            <li><a href="#" className="text-[12px] text-muted hover:text-amber transition-fast">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="font-mono text-[9px] text-muted tracking-[0.08em]">
          © 2026 Pathfinder Technologies, Inc. · All rights reserved
        </div>
        <div className="flex gap-4">
          <a href="#" className="font-mono text-[9px] text-muted tracking-[0.08em] hover:text-cream transition-fast">Privacy Policy</a>
          <a href="#" className="font-mono text-[9px] text-muted tracking-[0.08em] hover:text-cream transition-fast">Terms of Service</a>
          <a href="#" className="font-mono text-[9px] text-muted tracking-[0.08em] hover:text-cream transition-fast">Cookies</a>
        </div>
      </div>
    </footer>
  )
}