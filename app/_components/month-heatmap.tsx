import dayjs from "dayjs"

const WEEK_DAY_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"]

type ConsistencyByDay = Record<string, { workoutDayCompleted: boolean; workoutDayStarted: boolean }>

interface MonthHeatmapProps {
    consistencyByDay: ConsistencyByDay
    month: string // YYYY-MM
    today: string // YYYY-MM-DD, today in the user's timezone
}

export function MonthHeatmap({ consistencyByDay, month, today }: MonthHeatmapProps) {
    const monthStart = dayjs(`${month}-01`).startOf("month")
    const daysInMonth = monthStart.daysInMonth()
    const leadingBlanks = monthStart.day() // 0 (Sun) .. 6 (Sat)
    const todayKey = today

    const cells: Array<{ kind: "blank"; key: string } | {
        kind: "day"
        key: string
        isToday: boolean
        status: "completed" | "started" | "not-started"
    }> = []

    for (let i = 0; i < leadingBlanks; i++) {
        cells.push({ kind: "blank", key: `b${i}` })
    }
    for (let d = 1; d <= daysInMonth; d++) {
        const dateKey = monthStart.date(d).format("YYYY-MM-DD")
        const entry = consistencyByDay[dateKey]
        const status = entry?.workoutDayCompleted
            ? "completed"
            : entry?.workoutDayStarted
                ? "started"
                : "not-started"
        cells.push({ kind: "day", key: dateKey, isToday: dateKey === todayKey, status })
    }

    return (
        <div className="flex flex-col gap-1.5">
            <div className="grid grid-cols-7 gap-1.5">
                {WEEK_DAY_LABELS.map((label, i) => (
                    <span key={i} className="text-center text-xs font-medium text-muted-foreground">
                        {label}
                    </span>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
                {cells.map((cell) => {
                    if (cell.kind === "blank") {
                        return <div key={cell.key} aria-hidden />
                    }

                    let classes = "aspect-square w-full rounded-md border "
                    if (cell.status === "completed") {
                        classes += "bg-accent-orange border-accent-orange"
                    } else if (cell.status === "started") {
                        classes += "bg-accent-orange-light border-accent-orange-light"
                    } else {
                        classes += "bg-background border-border"
                    }
                    if (cell.isToday) {
                        classes += " ring-2 ring-accent-orange"
                    }

                    return <div key={cell.key} className={classes} />
                })}
            </div>
        </div>
    )
}
