import * as React from "react"
import { cn, STATUS_COLORS } from "@/lib/utils"

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: string;
  variant?: "default" | "outline" | "secondary" | "destructive";
}

export function Badge({ className, status, variant = "default", children, ...props }: BadgeProps) {
  const statusClass = status ? STATUS_COLORS[status] : "";
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        statusClass,
        !status && variant === "default" && "border-transparent bg-primary text-primary-foreground",
        !status && variant === "secondary" && "border-transparent bg-secondary text-secondary-foreground",
        !status && variant === "outline" && "text-foreground",
        !status && variant === "destructive" && "border-transparent bg-destructive text-destructive-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
