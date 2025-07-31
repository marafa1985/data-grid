"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  className?: string
  variant?: "default" | "compact"
}

export function StatCard({ label, value, icon, className, variant = "default" }: StatCardProps) {
  return (
    <Card className={cn("", className)}>
      <CardContent className={cn("p-3", variant === "compact" && "p-2")}>
        <div className="flex items-center gap-2">
          {icon && <div className="text-muted-foreground">{icon}</div>}
          <div>
            <div className="text-xs text-muted-foreground">{label}</div>
            <div className={cn("font-medium", variant === "compact" ? "text-sm" : "text-base")}>{value}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
