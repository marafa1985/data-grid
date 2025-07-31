"use client"

import type React from "react"

interface ColumnResizeHandleProps {
  columnKey: string
  onMouseDown: (e: React.MouseEvent, columnKey: string) => void
}

export function ColumnResizeHandle({ columnKey, onMouseDown }: ColumnResizeHandleProps) {
  return (
    <div
      className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 z-30"
      onMouseDown={(e) => onMouseDown(e, columnKey)}
    />
  )
}
