import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
    label: string
    icon: LucideIcon
    // Tailwind text color of the icon, the only saturated accent of the card.
    iconClassName: string
    className?: string
    children: ReactNode
}

export function StatCard({ label, icon: Icon, iconClassName, className, children }: StatCardProps) {
    return (
        <div className={cn("animate-rise rounded-3xl bg-card p-5 shadow-card", className)}>
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <Icon className={cn("size-4 shrink-0", iconClassName)} aria-hidden />
            </div>
            {children}
        </div>
    )
}
