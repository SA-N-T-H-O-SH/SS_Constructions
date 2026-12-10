import { cn } from "@/lib/utils"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean
}

export function Card({ className, glass = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-4xl overflow-hidden bg-white dark:bg-primary-light shadow-premium transition-transform duration-500 hover:scale-[1.02]",
        glass && "bg-white/20 backdrop-blur-lg border border-white/30 dark:bg-white/10 dark:border-white/20",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}