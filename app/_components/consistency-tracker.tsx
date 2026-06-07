import { Flame } from "lucide-react"
import Link from "next/link"
import dayjs from "dayjs"

const WEEK_DAY_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"]

interface ConsistencyTrackerProps {
    consistencyByDay: Record<string, { workoutDayCompleted: boolean; workoutDayStarted: boolean }>
    workoutStreak: number
}

export function ConsistencyTracker({ consistencyByDay, workoutStreak }: ConsistencyTrackerProps) {
    const today = dayjs().format("YYYY-MM-DD")
    const sortedDays = Object.keys(consistencyByDay).sort()

    return (
        <div className="flex flex-col gap-3 px-5">
            <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-foreground">Consistência</h2>
                <Link href="/stats" className="text-sm text-muted-foreground">Ver histórico</Link>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex flex-1 gap-1.5">
                    {sortedDays.map((dateKey, i) => {
                        const day = consistencyByDay[dateKey]
                        const isToday = dateKey === today

                        let squareClasses = "h-8 w-8 rounded-md border flex items-center justify-center text-xs font-medium "

                        if (day.workoutDayCompleted) {
                            squareClasses += "bg-accent-orange text-accent-orange-foreground border-accent-orange"
                        } else if (day.workoutDayStarted) {
                            squareClasses += "bg-accent-orange-light text-accent-orange-foreground border-accent-orange-light"
                        } else {
                            squareClasses += "bg-background text-muted-foreground border-border"
                        }

                        if (isToday) {
                            squareClasses += " ring-2 ring-accent-orange"
                        }

                        return (
                            <div key={dateKey} className={squareClasses}>
                                {WEEK_DAY_LABELS[i]}
                            </div>
                        )
                    })}
                </div>
                <div className="flex items-center gap-1">
                    <Flame className="h-5 w-5 text-accent-orange" />
                    <span className="text-base font-semibold text-foreground">{workoutStreak}</span>
                </div>
            </div>
        </div>
    )
}
