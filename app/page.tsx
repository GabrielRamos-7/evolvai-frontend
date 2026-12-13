import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { Inter_Tight } from "next/font/google"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Dumbbell } from "lucide-react"
import { authClient } from "./_lib/auth-client"
import { getUserTimeZone, todayIn } from "./_lib/timezone"
import { getHomeData } from "./_lib/api/fetch_generated"
import { BottomNav } from "./_components/bottom-nav"
import { ConsistencyTracker } from "./_components/consistency-tracker"
import { WorkoutDayCard } from "./_components/workout-day-card"
import { BoraButton } from "./_components/bora-button"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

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
        <div className={`flex min-h-screen flex-col bg-background pb-20 ${interTight.className}`}>
            {/* Banner */}
            <div className="relative h-[296px] w-full overflow-hidden">
                <Image
                    src="/home-banner.jpg"
                    alt=""
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                        <Image src="/text.svg" alt="FIT.AI" width={140} height={30} unoptimized />
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <p className="text-sm text-white/80">
                                Olá, {firstName}
                            </p>
                            <h1 className="text-2xl font-semibold text-white">
                                Bora treinar hoje?
                            </h1>
                        </div>
                        <BoraButton />
                    </div>
                </div>
            </div>

            {/* Consistency */}
            {homeData && (
                <div className="mt-5">
                    <ConsistencyTracker
                        consistencyByDay={homeData.consistencyByDay}
                        workoutStreak={homeData.workoutStreak}
                        today={today}
                    />
                </div>
            )}

            {/* Today's Workout */}
            {homeData?.todayWorkoutDay && (
                <div className="mt-5 px-5">
                    <h2 className="mb-3 text-base font-semibold text-foreground">Treino de hoje</h2>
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
                </div>
            )}

            {/* Exercise library */}
            <div className="mt-5 px-5">
                <h2 className="mb-3 text-base font-semibold text-foreground">Meus exercícios</h2>
                <Link
                    href="/exercises"
                    className="flex items-center gap-4 rounded-2xl border border-border p-4 active:bg-muted/60"
                >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Dumbbell className="h-5 w-5" />
                    </div>
                    <div className="flex flex-1 flex-col">
                        <span className="text-sm font-semibold text-foreground">Biblioteca de exercícios</span>
                        <span className="text-xs text-muted-foreground">Veja, crie e edite seus exercícios</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>
            </div>

            {/* Bottom Navigation */}
            <BottomNav />
        </div>
    )
}
