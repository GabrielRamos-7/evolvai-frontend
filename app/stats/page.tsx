import { redirect } from "next/navigation"
import { headers } from "next/headers"
import Link from "next/link"
import { Inter_Tight } from "next/font/google"
import { Flame, ChevronLeft, ChevronRight, Dumbbell, Percent, Clock } from "lucide-react"
import dayjs from "dayjs"
import { authClient } from "../_lib/auth-client"
import { getStats } from "../_lib/api/fetch_generated"
import { getUserTimeZone, todayIn } from "../_lib/timezone"
import { BottomNav } from "../_components/bottom-nav"
import { MonthHeatmap } from "../_components/month-heatmap"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

const MONTH_NAMES_PT = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
]

function formatDuration(seconds: number): string {
    const h = Math.floor(seconds / 3600)
    const m = Math.round((seconds % 3600) / 60)
    if (h === 0) return `${m}min`
    return m === 0 ? `${h}h` : `${h}h ${m}min`
}

export default async function StatsPage({
    searchParams,
}: {
    searchParams: Promise<{ month?: string }>
}) {
    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const { month } = await searchParams

    // "Today" in the user's timezone, not the server's.
    const today = todayIn(await getUserTimeZone())

    const currentMonth = dayjs(today).startOf("month")
    const valid = month && /^\d{4}-\d{2}$/.test(month)
    let active = valid ? dayjs(`${month}-01`).startOf("month") : currentMonth
    if (!active.isValid() || active.isAfter(currentMonth)) active = currentMonth
    const isCurrentMonth = active.isSame(currentMonth, "month")

    const from = active.startOf("month").format("YYYY-MM-DD")
    const to = isCurrentMonth
        ? today
        : active.endOf("month").format("YYYY-MM-DD")

    const response = await getStats({ from, to })
    const data = response.status === 200 ? response.data : null

    const streak = data?.workoutStreak ?? 0
    const streakColor = streak === 0 ? "text-muted-foreground" : "text-accent-orange"

    const prevMonth = active.subtract(1, "month").format("YYYY-MM")
    const nextMonth = active.add(1, "month").format("YYYY-MM")
    const canGoNext = !isCurrentMonth

    const metrics = data
        ? [
              { icon: Dumbbell, label: "Treinos concluídos", value: `${data.completedWorkoutsCount}`, full: false },
              { icon: Percent, label: "Taxa de conclusão", value: `${Math.round(data.conclusionRate * 100)}%`, full: false },
              { icon: Clock, label: "Tempo total", value: formatDuration(data.totalTimeInSeconds), full: true },
          ]
        : []

    return (
        <div className={`flex min-h-screen flex-col bg-background pb-20 ${interTight.className}`}>
            <div className="flex flex-col gap-6 p-5">
                <h1 className="text-lg font-semibold text-foreground">Estatísticas</h1>

                {/* Streak */}
                <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-2">
                        <Flame className={`h-8 w-8 ${streakColor}`} />
                        <span className={`text-4xl font-semibold ${streakColor}`}>{streak}</span>
                    </div>
                    <span className="text-xs font-medium uppercase text-muted-foreground">
                        {streak === 1 ? "dia seguido" : "dias seguidos"}
                    </span>
                </div>

                {/* Heatmap */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <Link
                            href={`/stats?month=${prevMonth}`}
                            className="flex h-8 w-8 items-center justify-center text-foreground"
                            aria-label="Mês anterior"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Link>
                        <span className="text-base font-semibold text-foreground">
                            {MONTH_NAMES_PT[active.month()]} {active.year()}
                        </span>
                        {canGoNext ? (
                            <Link
                                href={`/stats?month=${nextMonth}`}
                                className="flex h-8 w-8 items-center justify-center text-foreground"
                                aria-label="Próximo mês"
                            >
                                <ChevronRight className="h-5 w-5" />
                            </Link>
                        ) : (
                            <span
                                className="pointer-events-none flex h-8 w-8 items-center justify-center text-muted-foreground opacity-40"
                                aria-hidden
                            >
                                <ChevronRight className="h-5 w-5" />
                            </span>
                        )}
                    </div>
                    <MonthHeatmap consistencyByDay={data?.consistencyByDay ?? {}} month={active.format("YYYY-MM")} today={today} />
                </div>

                {/* Metrics */}
                {data ? (
                    <div className="grid grid-cols-2 gap-3">
                        {metrics.map((metric) => {
                            const Icon = metric.icon
                            return (
                                <div
                                    key={metric.label}
                                    className={`flex flex-col gap-2 rounded-xl border border-border p-4 ${metric.full ? "col-span-2" : ""}`}
                                >
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Icon className="h-4 w-4" />
                                        <span className="text-xs font-medium uppercase">{metric.label}</span>
                                    </div>
                                    <span className="text-2xl font-semibold text-foreground">{metric.value}</span>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-border p-6 text-center">
                        <p className="text-sm font-semibold text-foreground">Não foi possível carregar suas estatísticas</p>
                        <p className="text-xs text-muted-foreground">Tente novamente mais tarde.</p>
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    )
}
