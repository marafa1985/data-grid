"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { EyeOff } from "lucide-react"

interface EmptyStateProps {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  icon?: React.ReactNode
}

export function EmptyState({ title, description, actionLabel, onAction, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 p-8 text-center text-muted-foreground">
      {icon || <EyeOff className="h-8 w-8" />}
      <span className="font-medium">{title}</span>
      {description && <span className="text-sm">{description}</span>}
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
