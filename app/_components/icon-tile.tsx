import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const TONES = {
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    orange: "bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300",
    rose: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
    indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    purple: "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300",
    emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
}

export type IconTone = keyof typeof TONES

interface IconTileProps {
    icon: LucideIcon
    tone: IconTone
    className?: string
}

export function IconTile({ icon: Icon, tone, className }: IconTileProps) {
    return (
        <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", TONES[tone], className)}>
            <Icon className="size-5" aria-hidden />
        </div>
    )
}
