import { cn } from "@/lib/utils"

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  text?: string;
}

export function Loading({ size = "md", className, text }: LoadingProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <div className={cn(
        "animate-spin rounded-full border-4 border-primary/20 border-t-primary",
        size === "sm" && "h-6 w-6 border-2",
        size === "md" && "h-10 w-10",
        size === "lg" && "h-16 w-16 border-[6px]"
      )} />
      {text && <p className="text-sm text-muted-foreground">{text}</p>}
    </div>
  )
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border bg-card p-6 animate-pulse", className)}>
      <div className="h-4 bg-muted rounded w-3/4 mb-3" />
      <div className="h-3 bg-muted rounded w-1/2 mb-2" />
      <div className="h-3 bg-muted rounded w-2/3" />
    </div>
  )
}

export function PageLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loading size="lg" text="Carregando..." />
    </div>
  )
}
