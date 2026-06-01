import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { Inter_Tight } from "next/font/google"
import Image from "next/image"
import dayjs from "dayjs"
import { authClient } from "./_lib/auth-client"
import { getHomeData } from "./_lib/api/fetch_generated"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "./_components/bottom-nav"
import { ConsistencyTracker } from "./_components/consistency-tracker"
import { WorkoutDayCard } from "./_components/workout-day-card"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

export default async function Home() {
    const session = await authClient.getSession({
        fetchOptions: { headers: await headers() },
    })

    if (!session.data?.user) redirect("/auth")

    const homeResponse = await getHomeData(dayjs().format("YYYY-MM-DD"))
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
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/30" />
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                        <Image src="/fit-ai-logo.svg" alt="FIT.AI" width={70} height={30} unoptimized />
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <p className="text-sm text-background/80">
                                Olá, {firstName}
                            </p>
                            <h1 className="text-2xl font-semibold text-background">
                                Bora treinar hoje?
                            </h1>
                        </div>
                        <Badge className="w-fit rounded-full bg-accent-orange px-5 py-1.5 text-sm font-semibold text-accent-orange-foreground">
                            Bora!
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Consistency */}
            {homeData && (
                <div className="mt-5">
                    <ConsistencyTracker
                        consistencyByDay={homeData.consistencyByDay}
                        workoutStreak={homeData.workoutStreak}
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

            {/* Bottom Navigation */}
            <BottomNav />
        </div>
    )
}
