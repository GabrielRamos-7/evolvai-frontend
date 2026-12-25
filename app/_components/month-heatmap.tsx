import dayjs from "dayjs"
import { cn } from "@/lib/utils"

const WEEK_DAY_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"]

type ConsistencyByDay = Record<string, { workoutDayCompleted: boolean; workoutDayStarted: boolean }>

const STATUS_CLASSES = {
    completed: "bg-emerald-500 text-stone-950",
    started: "bg-orange-200 text-orange-900 dark:bg-orange-500/30 dark:text-orange-200",
    "not-started": "bg-tile text-muted-foreground ring-1 ring-border",
}

const STATUS_LABELS = { completed: "concluído", started: "iniciado", "not-started": null }

interface MonthHeatmapProps {
    consistencyByDay: ConsistencyByDay
    month: string // YYYY-MM
    today: string // YYYY-MM-DD, today in the user's timezone
}

export function MonthHeatmap({ consistencyByDay, month, today }: MonthHeatmapProps) {
    const monthStart = dayjs(`${month}-01`).startOf("month")
    const leadingBlanks = monthStart.day() // 0 (Sun) .. 6 (Sat)

    const days = Array.from({ length: monthStart.daysInMonth() }, (_, i) => {
        const dateKey = monthStart.date(i + 1).format("YYYY-MM-DD")
        const entry = consistencyByDay[dateKey]
        const status: keyof typeof STATUS_CLASSES = entry?.workoutDayCompleted
            ? "completed"
            : entry?.workoutDayStarted
              ? "started"
              : "not-started"
        return { dateKey, number: i + 1, status }
    })

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium">
                {WEEK_DAY_LABELS.map((label, i) => (
                    <span key={i} className="pb-1 text-muted-foreground" aria-hidden>
                        {label}
                    </span>
                ))}
                {days.map(({ dateKey, number, status }, i) => (
                    <div
                        key={dateKey}
                        style={i === 0 ? { gridColumnStart: leadingBlanks + 1 } : undefined}
                        aria-current={dateKey === today ? "date" : undefined}
                        className={cn(
                            "flex aspect-square items-center justify-center rounded-xl tabular-nums",
                            STATUS_CLASSES[status],
                            dateKey === today && "font-semibold text-foreground ring-2 ring-primary",
                            dateKey === today && status === "completed" && "text-stone-950",
                        )}
                    >
                        {number}
                        {STATUS_LABELS[status] && <span className="sr-only">{STATUS_LABELS[status]}</span>}
                    </div>
                ))}
            </div>
            <div className="flex justify-center gap-5 text-xs text-muted-foreground" aria-hidden>
                <span className="flex items-center gap-1.5">
                    <span className="size-3 rounded-sm bg-emerald-500" /> Concluído
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-3 rounded-sm bg-orange-200 dark:bg-orange-500/30" /> Iniciado
                </span>
            </div>
        </div>
    )
}
