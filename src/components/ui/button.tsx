import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[3px] text-xs font-bold tracking-[0.06em] uppercase transition-fast disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-amber text-ink hover:bg-amber-light hover:-translate-y-[1px] active:translate-y-0",
        ghost:
          "bg-transparent text-cream-3 border border-border-mid font-semibold hover:border-border-strong hover:text-cream",
        monoLink:
          "bg-transparent text-amber font-mono text-[11px] tracking-[0.1em] border-b border-amber rounded-none hover:bg-amber/10",
        navCta:
          "bg-amber text-ink tracking-[0.08em] font-bold",
      },
      size: {
        default: "px-5 py-[11px]",
        ghost: "px-[18px] py-[10px]",
        monoLink: "py-1.5 px-0",
        navCta: "px-[14px] py-[7px] text-[11px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }