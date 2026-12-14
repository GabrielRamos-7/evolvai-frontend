import { redirect } from "next/navigation"
import { headers } from "next/headers"
import Link from "next/link"
import Image from "next/image"
import { Inter_Tight } from "next/font/google"
import { ChevronLeft, Clock, Dumbbell, Pencil, Zap } from "lucide-react"
import { authClient } from "@/app/_lib/auth-client"
import { getWorkoutDay, listExercises } from "@/app/_lib/api/fetch_generated"
import { getUserTimeZone, todayIn } from "@/app/_lib/timezone"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/app/_components/bottom-nav"
import { StartSessionButton, CompleteSessionButton, CompletedButton } from "./session-buttons"
import { ExerciseHelpButton } from "@/app/_components/exercise-help-button"
import { WorkoutDayEditor } from "@/app/_components/workout-day-editor"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

const WEEKDAY_LABELS: Record<string, string> = {
    MONDAY: "Segunda",
    TUESDAY: "Terça",
    WEDNESDAY: "Quarta",
    THURSDAY: "Quinta",
    FRIDAY: "Sexta",
    SATURDAY: "Sábado",
    SUNDAY: "Domingo",
}

function formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60)
    if (minutes >= 60) {
        const hours = Math.floor(minutes / 60)
        const remainingMinutes = minutes % 60
        return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`
    }
    return `${minutes}min`
}

export default async function WorkoutDayPage({
    params,
    searchParams,
}: {
    params: Promise<{ workoutPlanId: string; workoutDayId: string }>
    searchParams: Promise<{ edit?: string }>
}) {
    const { workoutPlanId, workoutDayId } = await params
    const wantsEdit = (await searchParams).edit === "1"

    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const response = await getWorkoutDay(workoutPlanId, workoutDayId)

    if (response.status !== 200) redirect("/")

    const workoutDay = response.data

    // A day is a weekly template: only today's sessions decide the button
    // state. Older sessions (previous weeks) must not mark it started/done.
    // The API returns each session's date in the user's timezone, so compare
    // against today in that same timezone.
    const today = todayIn(await getUserTimeZone())
    const todaySessions = workoutDay.sessions.filter((s) => s.startedAt === today)
    const activeSession = todaySessions.find((s) => !s.completedAt)
    const completedSession = todaySessions.find((s) => s.completedAt)
    const hasStarted = !!activeSession
    const hasCompleted = !!completedSession

    // Editing is offered only before today's session starts, and never on rest
    // days (they can't have exercises; the Agenda turns days into rest instead).
    const canEdit = !workoutDay.isRest && !hasStarted && !hasCompleted
    const libraryResponse = wantsEdit && canEdit ? await listExercises() : null
    const library = libraryResponse?.status === 200 ? libraryResponse.data : null
    const editing = !!library
    const sortedExercises = [...workoutDay.exercises].sort((a, b) => a.order - b.order)

    return (
        <div className={`flex min-h-screen flex-col bg-background ${editing ? "pb-28" : "pb-20"} ${interTight.className}`}>
            <div className="flex flex-col gap-5 p-5">
                {/* Header */}
                <div className="flex items-center justify-between">
                    {/* While editing, back leaves edit mode and returns to this workout. */}
                    <Link
                        href={editing ? `/workout/${workoutPlanId}/${workoutDayId}` : "/workouts"}
                        aria-label="Voltar"
                    >
                        <ChevronLeft className="h-6 w-6 text-foreground" />
                    </Link>
                    <h1 className="text-lg font-semibold text-foreground">
                        {editing
                            ? "Editar treino"
                            : hasStarted
                              ? "Treino de Hoje"
                              : WEEKDAY_LABELS[workoutDay.weekDay] ?? workoutDay.weekDay}
                    </h1>
                    {canEdit && !editing ? (
                        <Link
                            href={`/workout/${workoutPlanId}/${workoutDayId}?edit=1`}
                            aria-label="Editar treino"
                            className="-m-2 p-2"
                        >
                            <Pencil className="h-5 w-5 text-foreground" />
                        </Link>
                    ) : (
                        <div className="h-6 w-6" />
                    )}
                </div>

                {/* Workout Card */}
                <div className="relative h-[200px] w-full overflow-hidden rounded-xl">
                    {workoutDay.coverImageUrl ? (
                        <Image
                            src={workoutDay.coverImageUrl}
                            alt={workoutDay.name}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    ) : (
                        <div className="absolute inset-0 bg-black" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute inset-0 flex flex-col justify-between p-5">
                        <div>
                            <Badge className="gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold uppercase text-white backdrop-blur-sm">
                                <span className="text-xs">{WEEKDAY_LABELS[workoutDay.weekDay] ?? workoutDay.weekDay}</span>
                            </Badge>
                        </div>
                        <div className="flex items-end justify-between">
                            <div className="flex flex-col gap-2">
                                <h2 className="text-2xl font-semibold leading-tight text-white">
                                    {workoutDay.name}
                                </h2>
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1 text-white/70">
                                        <Clock className="h-3.5 w-3.5" />
                                        <span className="text-xs">{formatDuration(workoutDay.estimatedDurationInSeconds)}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-white/70">
                                        <Dumbbell className="h-3.5 w-3.5" />
                                        <span className="text-xs">{workoutDay.exercises.length} exercícios</span>
                                    </div>
                                </div>
                            </div>
                            {!editing && !hasStarted && !hasCompleted && (
                                <StartSessionButton
                                    workoutPlanId={workoutPlanId}
                                    workoutDayId={workoutDayId}
                                />
                            )}
                        </div>
                    </div>
                </div>

                {editing ? (
                    <WorkoutDayEditor
                        workoutPlanId={workoutPlanId}
                        workoutDayId={workoutDayId}
                        initialName={workoutDay.name}
                        initialExercises={sortedExercises.map(({ id, name, sets, reps, restTimeInSeconds }) => ({
                            id,
                            name,
                            sets,
                            reps,
                            restTimeInSeconds,
                        }))}
                        library={library}
                    />
                ) : (
                    <>
                        {/* Exercises List */}
                        <div className="flex flex-col gap-3">
                            {sortedExercises.map((exercise) => (
                                <div
                                    key={exercise.id}
                                    className="flex items-start justify-between rounded-xl border border-border p-4"
                                >
                                    <div className="flex flex-1 flex-col gap-3">
                                        <div className="flex items-center justify-between">
                                            <p className="text-base font-semibold text-foreground">
                                                {exercise.name}
                                            </p>
                                            <ExerciseHelpButton exerciseName={exercise.name} />
                                        </div>
                                        <div className="flex gap-1.5">
                                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold uppercase text-muted-foreground">
                                                {exercise.sets} séries
                                            </span>
                                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold uppercase text-muted-foreground">
                                                {exercise.reps} reps
                                            </span>
                                            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold uppercase text-muted-foreground">
                                                <Zap className="h-3.5 w-3.5" />
                                                {exercise.restTimeInSeconds}s
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Action Button */}
                        {hasCompleted ? (
                            <CompletedButton />
                        ) : hasStarted ? (
                            <CompleteSessionButton
                                workoutPlanId={workoutPlanId}
                                workoutDayId={workoutDayId}
                                sessionId={activeSession.id}
                            />
                        ) : null}
                    </>
                )}
            </div>

            <BottomNav />
        </div>
    )
}
