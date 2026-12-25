import { Check, ChevronRight, Flame } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const WEEK_DAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]

interface ConsistencyTrackerProps {
    consistencyByDay: Record<string, { workoutDayCompleted: boolean; workoutDayStarted: boolean }>
    workoutStreak: number
    today: string // YYYY-MM-DD, today in the user's timezone
}

export function ConsistencyTracker({ consistencyByDay, workoutStreak, today }: ConsistencyTrackerProps) {
    const sortedDays = Object.keys(consistencyByDay).sort()

    return (
        <Card className="animate-rise [animation-delay:80ms]">
            <CardHeader>
                <CardTitle>
                    <h2>Consistência</h2>
                </CardTitle>
                <CardDescription>Sua semana de treinos</CardDescription>
                <CardAction>
                    <Badge variant="next" className="gap-1 text-sm">
                        <Flame className="size-4!" aria-hidden />
                        {workoutStreak} {workoutStreak === 1 ? "dia" : "dias"}
                    </Badge>
                </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <ol className="grid grid-cols-7 gap-1.5 text-center text-xs font-medium">
                    {sortedDays.map((dateKey, i) => {
                        const day = consistencyByDay[dateKey]
                        const isToday = dateKey === today
                        const status = day.workoutDayCompleted
                            ? "concluído"
                            : day.workoutDayStarted
                              ? "iniciado"
                              : null

                        return (
                            <li
                                key={dateKey}
                                aria-current={isToday ? "date" : undefined}
                                className={cn(
                                    "flex flex-col items-center gap-0.5 rounded-xl py-2 ring-1",
                                    isToday
                                        ? "bg-primary text-primary-foreground ring-primary"
                                        : "bg-tile text-stone-600 ring-border dark:text-stone-300",
                                )}
                            >
                                <span>{WEEK_DAY_LABELS[i]}</span>
                                <span className="text-sm font-semibold tracking-tight">{Number(dateKey.slice(-2))}</span>
                                <span
                                    className={cn(
                                        "mt-1 flex size-4 items-center justify-center rounded-full",
                                        day.workoutDayCompleted
                                            ? "bg-emerald-500 text-white"
                                            : day.workoutDayStarted
                                              ? "bg-orange-400"
                                              : "border border-current opacity-20",
                                    )}
                                >
                                    {day.workoutDayCompleted && <Check className="size-3 stroke-3!" aria-hidden />}
                                    {status && <span className="sr-only">{status}</span>}
                                </span>
                            </li>
                        )
                    })}
                </ol>
                <Button asChild variant="outline">
                    <Link href="/stats">
                        Ver histórico
                        <ChevronRight />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    )
}
