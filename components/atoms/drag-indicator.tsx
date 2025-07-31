"use client"

import { cn } from "@/lib/utils"

interface DragIndicatorProps {
  position: "left" | "right"
  visible: boolean
  className?: string
}

export function DragIndicator({ position, visible, className }: DragIndicatorProps) {
  if (!visible) return null

  return (
    <div
      className={cn(
        "absolute top-0 bottom-0 w-1 bg-blue-500 z-40",
        position === "left" ? "left-0" : "right-0",
        className,
      )}
    />
  )
}
