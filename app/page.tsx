import { redirect } from "next/navigation"
import { headers } from "next/headers"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Dumbbell } from "lucide-react"
import { authClient } from "./_lib/auth-client"
import { getUserTimeZone, todayIn } from "./_lib/timezone"
import { getHomeData } from "./_lib/api/fetch_generated"
import { ConsistencyTracker } from "./_components/consistency-tracker"
import { WorkoutDayCard } from "./_components/workout-day-card"
import { BoraButton } from "./_components/bora-button"
import { IconTile } from "./_components/icon-tile"
import { PageShell } from "./_components/page-shell"
import { PhotoCard } from "./_components/photo-card"

export default async function Home() {
    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    // "Today" in the user's timezone, not the server's.
    const today = todayIn(await getUserTimeZone())
    const homeResponse = await getHomeData(today)
    const homeData = homeResponse.status === 200 ? homeResponse.data : null

    const firstName = session.data.user.name?.split(" ")[0] ?? ""

    return (
        <PageShell>
            <PhotoCard
                src="/home-banner.jpg"
                priority
                className="h-80 animate-rise"
                imageClassName="object-[center_30%]"
            >
                <Image src="/text.svg" alt="Evolv" width={120} height={26} unoptimized />
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-stone-200">Olá, {firstName}</p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">Bora treinar hoje?</h1>
                    </div>
                    <BoraButton />
                </div>
            </PhotoCard>

            {homeData && (
                <ConsistencyTracker
                    consistencyByDay={homeData.consistencyByDay}
                    workoutStreak={homeData.workoutStreak}
                    today={today}
                />
            )}

            {homeData?.todayWorkoutDay && (
                <section className="mt-2 flex animate-rise flex-col gap-3 [animation-delay:160ms]">
                    <h2 className="text-xl font-semibold tracking-tight">Treino de hoje</h2>
                    <WorkoutDayCard
                        name={homeData.todayWorkoutDay.name}
                        weekDay={homeData.todayWorkoutDay.weekDay}
                        isRest={homeData.todayWorkoutDay.isRest}
                        estimatedDurationInSeconds={homeData.todayWorkoutDay.estimatedDurationInSeconds}
                        exercisesCount={homeData.todayWorkoutDay.exercisesCount}
                        coverImageUrl={homeData.todayWorkoutDay.coverImageUrl}
                        workoutPlanId={homeData.todayWorkoutDay.workoutPlanId}
                        workoutDayId={homeData.todayWorkoutDay.id}
                    />
                </section>
            )}

            <section className="mt-2 flex animate-rise flex-col gap-3 [animation-delay:240ms]">
                <h2 className="text-xl font-semibold tracking-tight">Meus exercícios</h2>
                <Link
                    href="/exercises"
                    className="flex items-center gap-4 rounded-3xl bg-card p-4 shadow-card transition-colors hover:bg-tile"
                >
                    <IconTile icon={Dumbbell} tone="orange" />
                    <div className="flex-1">
                        <p className="font-medium">Biblioteca de exercícios</p>
                        <p className="text-sm text-muted-foreground">Veja, crie e edite seus exercícios</p>
                    </div>
                    <ChevronRight className="size-5 text-muted-foreground" aria-hidden />
                </Link>
            </section>
        </PageShell>
    )
}
