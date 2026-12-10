export function MarqueeText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden whitespace-nowrap ${className}`}>
      <div className="animate-marquee inline-block">{children}</div>
      <div className="animate-marquee2 inline-block absolute top-0 left-0">{children}</div>
    </div>
  )
}