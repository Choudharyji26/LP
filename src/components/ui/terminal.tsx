"use client"

import React, { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface TerminalProps {
  className?: string
}

export function Terminal({ className }: TerminalProps) {
  const [session, setSession] = useState(8412)
  const [visibleLines, setVisibleLines] = useState<number>(0)
  const [isTyping, setIsTyping] = useState(false)

  const lines = [
    { type: "command", prompt: "→ ", cmd: "Loading profile: Sarah Chen, PM · 4 yrs exp" },
    { type: "command", prompt: "→ ", cmd: "Scanning 2,400 new listings today ···" },
    { type: "spacer" },
    { type: "command", prompt: "→ ", cmd: "match", out: " Stripe · Senior PM · $195k · SF" },
    { type: "success", icon: "✓ ", text: "ATS score: 94%" },
    { type: "success", icon: "✓ ", text: "Resume tailored in 4s" },
    { type: "success", icon: "✓ ", text: "Applied via Greenhouse" },
    { type: "spacer" },
    { type: "command", prompt: "→ ", cmd: "match", out: " Linear · PM, Growth · $175k · Remote" },
    { type: "success", icon: "✓ ", text: "ATS score: 88%" },
    { type: "success", icon: "✓ ", text: "Applied via Ashby" },
    { type: "spacer" },
    { type: "final", text: "▸ 18 applications sent today" },
  ]

  useEffect(() => {
    let timeout: NodeJS.Timeout

    const typeLines = async () => {
      setIsTyping(true)
      for (let i = 0; i <= lines.length; i++) {
        setVisibleLines(i)
        // Wait 300ms between lines
        await new Promise((resolve) => setTimeout(resolve, 300))
      }
      setIsTyping(false)

      // Wait 3 seconds, then restart
      timeout = setTimeout(() => {
        setVisibleLines(0)
        setSession((prev) => prev + Math.floor(Math.random() * 100))
      }, 3000)
    }

    typeLines()

    return () => clearTimeout(timeout)
  }, [session, lines.length])

  return (
    <div className={cn("bg-[#090907] border border-border-mid rounded-md overflow-hidden font-mono", className)}>
      <div className="bg-ink-2 px-[14px] py-[9px] flex items-center gap-[6px] border-b border-border">
        <div className="w-[9px] h-[9px] rounded-full bg-[#ff5f57]" />
        <div className="w-[9px] h-[9px] rounded-full bg-[#febc2e]" />
        <div className="w-[9px] h-[9px] rounded-full bg-[#28c840]" />
        <div className="font-mono text-[10px] text-muted tracking-[0.1em] ml-[6px]">
          pathfinder · auto-apply · session #{session.toLocaleString()}
        </div>
      </div>

      <div className="p-4 leading-[1.9] text-[11px] min-h-[300px]">
        {lines.slice(0, visibleLines).map((line, idx) => {
          if (line.type === "spacer") {
            return <span key={idx} className="h-2 block" />
          }
          if (line.type === "command") {
            return (
              <span key={idx} className="block animate-fade-in">
                <span className="text-amber">{line.prompt}</span>
                {line.out ? (
                  <>
                    <span className="text-cream-2">{line.cmd}</span>
                    <span className="text-muted">{line.out}</span>
                  </>
                ) : (
                  <span className="text-muted">{line.cmd}</span>
                )}
              </span>
            )
          }
          if (line.type === "success") {
            return (
              <span key={idx} className="block pl-3 animate-fade-in">
                <span className="text-lime">{line.icon}</span>
                <span className="text-muted">{line.text}</span>
              </span>
            )
          }
          if (line.type === "final") {
            return (
              <span key={idx} className="block text-amber animate-fade-in">
                {line.text}
                <span className="inline-block w-[7px] h-[13px] bg-amber ml-[2px] align-middle animate-blink" />
              </span>
            )
          }
          return null
        })}
        {isTyping && visibleLines < lines.length && (
           <span className="inline-block w-[7px] h-[13px] bg-amber ml-[2px] align-middle animate-blink" />
        )}
      </div>
    </div>
  )
}