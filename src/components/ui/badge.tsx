import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-[5px] font-mono text-[9px] tracking-[0.1em] uppercase px-[10px] py-1 rounded-sm transition-fast",
  {
    variants: {
      variant: {
        applied: "bg-amber-dim text-amber",
        interview: "bg-lime-dim text-lime",
        offer: "bg-[rgba(200,240,74,0.18)] text-lime border border-[rgba(200,240,74,0.3)]",
        rejected: "bg-[rgba(244,239,230,0.05)] text-muted",
        hero: "bg-amber-dim text-amber border border-[rgba(232,160,32,0.2)]",
        tag: "bg-transparent text-cream-3 border border-border-mid",
        priceTag: "bg-amber-dim text-amber border border-[rgba(232,160,32,0.2)] tracking-[0.14em] py-[3px] px-[7px]",
        tagPillAmber: "bg-amber-dim border border-[rgba(232,160,32,0.2)] text-amber px-[9px] tracking-[0.12em]",
        tagPillLime: "bg-lime-dim border border-[rgba(200,240,74,0.2)] text-lime px-[9px] tracking-[0.12em]",
      },
    },
    defaultVariants: {
      variant: "applied",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  showDot?: boolean
  dotPulse?: boolean
}

function Badge({ className, variant, showDot, dotPulse, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {showDot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "applied" || variant === "hero" ? "bg-amber" : "bg-lime",
            dotPulse && variant === "interview" && "animate-pulse"
          )}
        />
      )}
      {children}
    </div>
  )
}

export { Badge, badgeVariants }