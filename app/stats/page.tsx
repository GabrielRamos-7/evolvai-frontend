import { redirect } from "next/navigation"
import { headers } from "next/headers"
import Link from "next/link"
import { Flame, ChevronLeft, ChevronRight, Dumbbell, Target, Clock } from "lucide-react"
import dayjs from "dayjs"
import { authClient } from "../_lib/auth-client"
import { getStats } from "../_lib/api/fetch_generated"
import { getUserTimeZone, todayIn } from "../_lib/timezone"
import { formatDuration } from "../_lib/format"
import { Metric } from "../_components/metric"
import { PageHeader } from "../_components/page-header"
import { PageShell } from "../_components/page-shell"
import { PhotoCard } from "../_components/photo-card"
import { RingGauge } from "../_components/ring-gauge"
import { StatCard } from "../_components/stat-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { MonthHeatmap } from "../_components/month-heatmap"

const MONTH_NAMES_PT = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
]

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

    const prevMonth = active.subtract(1, "month").format("YYYY-MM")
    const nextMonth = active.add(1, "month").format("YYYY-MM")
    const canGoNext = !isCurrentMonth

    return (
        <PageShell>
            <PageHeader title="Estatísticas" />

            <PhotoCard src="/gym-background5.jpg" className="h-44 animate-rise">
                <Badge className="bg-stone-900/50 text-stone-100 backdrop-blur-sm">
                    <Flame className={cn(streak > 0 && "text-amber-400")} aria-hidden />
                    Sequência atual
                </Badge>
                <p className="text-5xl font-semibold tracking-tight tabular-nums">
                    {streak}
                    <span className="ml-2 text-base font-medium text-stone-200">
                        {streak === 1 ? "dia seguido" : "dias seguidos"}
                    </span>
                </p>
            </PhotoCard>

            <Card className="animate-rise px-5 [animation-delay:80ms]">
                <div className="flex items-center justify-between">
                    <Button asChild variant="outline" size="icon-lg">
                        <Link href={`/stats?month=${prevMonth}`} aria-label="Mês anterior">
                            <ChevronLeft className="size-5" />
                        </Link>
                    </Button>
                    <h2 className="text-lg font-semibold tracking-tight">
                        {MONTH_NAMES_PT[active.month()]} {active.year()}
                    </h2>
                    {canGoNext ? (
                        <Button asChild variant="outline" size="icon-lg">
                            <Link href={`/stats?month=${nextMonth}`} aria-label="Próximo mês">
                                <ChevronRight className="size-5" />
                            </Link>
                        </Button>
                    ) : (
                        <Button variant="outline" size="icon-lg" disabled aria-label="Próximo mês">
                            <ChevronRight className="size-5" />
                        </Button>
                    )}
                </div>
                <MonthHeatmap
                    consistencyByDay={data?.consistencyByDay ?? {}}
                    month={active.format("YYYY-MM")}
                    today={today}
                />
            </Card>

            {data ? (
                <div className="grid grid-cols-2 gap-4">
                    <StatCard
                        label="Conclusão"
                        icon={Target}
                        iconClassName="text-rose-500"
                        className="row-span-2 [animation-delay:160ms]"
                    >
                        <div className="mt-5 flex justify-center">
                            <RingGauge
                                value={data.conclusionRate}
                                text={`${Math.round(data.conclusionRate * 100)}%`}
                                caption="dos treinos"
                            />
                        </div>
                    </StatCard>
                    <StatCard
                        label="Concluídos"
                        icon={Dumbbell}
                        iconClassName="text-blue-600 dark:text-blue-400"
                        className="[animation-delay:220ms]"
                    >
                        <Metric
                            value={`${data.completedWorkoutsCount}`}
                            unit={data.completedWorkoutsCount === 1 ? "treino" : "treinos"}
                        />
                    </StatCard>
                    <StatCard
                        label="Tempo total"
                        icon={Clock}
                        iconClassName="text-indigo-600 dark:text-indigo-400"
                        className="[animation-delay:280ms]"
                    >
                        <Metric value={formatDuration(data.totalTimeInSeconds)} />
                    </StatCard>
                </div>
            ) : (
                <Card className="items-center gap-1 px-5 text-center">
                    <p className="font-medium">Não foi possível carregar suas estatísticas</p>
                    <p className="text-sm text-muted-foreground">Tente novamente mais tarde.</p>
                </Card>
            )}
        </PageShell>
    )
}
