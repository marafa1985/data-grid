"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface IconButtonProps {
  icon: React.ReactNode
  onClick?: () => void
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  disabled?: boolean
  "aria-label"?: string
}

export function IconButton({
  icon,
  onClick,
  variant = "ghost",
  size = "sm",
  className,
  disabled,
  "aria-label": ariaLabel,
}: IconButtonProps) {
  const sizeClasses = {
    sm: "h-6 w-6 p-0",
    md: "h-8 w-8 p-0",
    lg: "h-10 w-10 p-0",
  }

  return (
    <Button
      variant={variant}
      size="sm"
      className={cn(sizeClasses[size], className)}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {icon}
    </Button>
  )
}
