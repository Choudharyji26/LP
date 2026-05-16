"use client"

import React, { useState, useEffect } from "react"
import { motion, useScroll } from "framer-motion"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 80)
    })
  }, [scrollY])

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <motion.nav
      className="sticky top-0 z-[100] h-[52px] w-full px-4 md:px-6 lg:px-12 flex items-center justify-between bg-ink/95 backdrop-blur-md border-b border-border-subtle"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.26 }}
    >
      <div className="flex items-center gap-2 font-mono text-xs text-cream tracking-[0.1em] uppercase">
        <div className="w-[18px] h-[18px] bg-amber [clip-path:polygon(50%_0%,100%_100%,0%_100%)]" />
        PATHFINDER
      </div>

      <motion.ul
        className="hidden md:flex gap-7 list-none m-0 p-0"
        animate={{ opacity: isScrolled ? 0 : 1, pointerEvents: isScrolled ? "none" : "auto" }}
        transition={{ duration: 0.26, ease: "easeOut" }}
      >
        <li><a href="#" className="font-sans font-semibold text-[11px] tracking-[0.08em] uppercase text-muted hover:text-amber transition-fast">Product</a></li>
        <li><a href="#" className="font-sans font-semibold text-[11px] tracking-[0.08em] uppercase text-muted hover:text-amber transition-fast">Pricing</a></li>
        <li><a href="#" className="font-sans font-semibold text-[11px] tracking-[0.08em] uppercase text-muted hover:text-amber transition-fast">Resources</a></li>
        <li><a href="#" className="font-sans font-semibold text-[11px] tracking-[0.08em] uppercase text-muted hover:text-amber transition-fast">Blog</a></li>
      </motion.ul>

      <div className="flex items-center gap-3">
        <a href="#" className="hidden md:inline-block font-mono text-[10px] text-muted tracking-[0.08em] uppercase hover:text-cream transition-fast p-1.5">
          Log in
        </a>
        <Button variant="navCta" size="navCta">Start free →</Button>
        <button
          className="md:hidden w-6 h-6 flex flex-col justify-center items-center gap-1.5 ml-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="w-4 h-[1px] bg-cream" />
          <span className="w-4 h-[1px] bg-cream" />
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[52px] left-0 right-0 bg-ink-2 border-b border-border-subtle p-4 flex flex-col gap-4 shadow-xl">
          <ul className="list-none flex flex-col gap-3">
            <li><a href="#" className="font-sans font-bold text-[13px] tracking-[0.08em] uppercase text-cream hover:text-amber">Product</a></li>
            <li><a href="#" className="font-sans font-bold text-[13px] tracking-[0.08em] uppercase text-cream hover:text-amber">Pricing</a></li>
            <li><a href="#" className="font-sans font-bold text-[13px] tracking-[0.08em] uppercase text-cream hover:text-amber">Resources</a></li>
            <li><a href="#" className="font-sans font-bold text-[13px] tracking-[0.08em] uppercase text-cream hover:text-amber">Blog</a></li>
          </ul>
          <a href="#" className="font-mono text-[11px] text-muted tracking-[0.08em] uppercase hover:text-cream py-2 border-t border-border-subtle mt-2">
            Log in
          </a>
        </div>
      )}
    </motion.nav>
  )
}