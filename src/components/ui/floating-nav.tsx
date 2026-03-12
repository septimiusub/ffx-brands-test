import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const floatingNavVariants = cva(
  "fixed z-50 flex items-center bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] border border-[var(--glass-border)] shadow-[var(--glass-shadow),var(--glass-shadow-inset)]",
  {
    variants: {
      position: {
        top: "top-[var(--float-margin)] left-[var(--float-margin)] right-[var(--float-margin)]",
        bottom: "bottom-[var(--float-margin)] left-[var(--float-margin)] right-[var(--float-margin)]",
        "top-center": "top-[var(--float-margin)] left-1/2 -translate-x-1/2",
        "bottom-center": "bottom-[var(--float-margin)] left-1/2 -translate-x-1/2",
      },
      size: {
        sm: "h-10 px-3 gap-1 rounded-lg",
        default: "h-12 px-4 gap-2 rounded-xl",
        lg: "h-14 px-6 gap-3 rounded-2xl",
      },
    },
    defaultVariants: {
      position: "top",
      size: "default",
    },
  }
)

function FloatingNav({
  className,
  position,
  size,
  ...props
}: React.ComponentProps<"nav"> & VariantProps<typeof floatingNavVariants>) {
  return (
    <nav
      data-slot="floating-nav"
      className={cn(floatingNavVariants({ position, size, className }))}
      {...props}
    />
  )
}

const floatingIslandVariants = cva(
  "flex items-center bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] border border-[var(--glass-border)] shadow-[var(--glass-shadow),var(--glass-shadow-inset)]",
  {
    variants: {
      radius: {
        sm: "rounded-lg",
        default: "rounded-xl",
        lg: "rounded-2xl",
        full: "rounded-full",
      },
      padding: {
        sm: "p-2",
        default: "p-3",
        lg: "p-4",
      },
    },
    defaultVariants: {
      radius: "default",
      padding: "default",
    },
  }
)

function FloatingIsland({
  className,
  radius,
  padding,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof floatingIslandVariants>) {
  return (
    <div
      data-slot="floating-island"
      className={cn(floatingIslandVariants({ radius, padding, className }))}
      {...props}
    />
  )
}

export {
  FloatingNav,
  FloatingIsland,
  floatingNavVariants,
  floatingIslandVariants,
}
