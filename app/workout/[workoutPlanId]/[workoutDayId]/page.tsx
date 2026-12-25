import { redirect } from "next/navigation"
import { headers } from "next/headers"
import Link from "next/link"
import { Pencil, Timer } from "lucide-react"
import { authClient } from "@/app/_lib/auth-client"
import { getWorkoutDay, listExercises } from "@/app/_lib/api/fetch_generated"
import { getUserTimeZone, todayIn } from "@/app/_lib/timezone"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { formatDuration, WEEKDAY_LABELS } from "@/app/_lib/format"
import { PageHeader } from "@/app/_components/page-header"
import { PageShell } from "@/app/_components/page-shell"
import { PhotoCard } from "@/app/_components/photo-card"
import { WorkoutMeta } from "@/app/_components/workout-meta"
import { StartSessionButton, CompleteSessionButton, CompletedButton } from "./session-buttons"
import { ExerciseHelpButton } from "@/app/_components/exercise-help-button"
import { WorkoutDayEditor } from "@/app/_components/workout-day-editor"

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
    const weekDayLabel = WEEKDAY_LABELS[workoutDay.weekDay] ?? workoutDay.weekDay
    const sortedExercises = [...workoutDay.exercises].sort((a, b) => a.order - b.order)

    return (
        <PageShell showNav={!editing}>
            {/* While editing, back leaves edit mode and returns to this workout. */}
            <PageHeader
                title={editing ? "Editar treino" : hasStarted ? "Treino de Hoje" : weekDayLabel}
                backHref={editing ? `/workout/${workoutPlanId}/${workoutDayId}` : "/workouts"}
                action={
                    canEdit && !editing ? (
                        <Button asChild variant="outline" size="icon-lg">
                            <Link href={`/workout/${workoutPlanId}/${workoutDayId}?edit=1`} aria-label="Editar treino">
                                <Pencil />
                            </Link>
                        </Button>
                    ) : undefined
                }
            />

            <PhotoCard src={workoutDay.coverImageUrl} alt={workoutDay.name} unoptimized className="h-64 animate-rise">
                <div className="flex gap-1.5">
                    <Badge className="bg-stone-900/50 text-stone-100 backdrop-blur-sm">{weekDayLabel}</Badge>
                    {hasCompleted ? (
                        <Badge className="bg-emerald-100 text-emerald-700">Concluído</Badge>
                    ) : hasStarted ? (
                        <Badge className="bg-orange-100 text-orange-700">Em andamento</Badge>
                    ) : null}
                </div>
                <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                        <h2 className="text-2xl font-semibold tracking-tight">{workoutDay.name}</h2>
                        <WorkoutMeta
                            duration={formatDuration(workoutDay.estimatedDurationInSeconds)}
                            exercisesCount={workoutDay.exercises.length}
                        />
                    </div>
                    {!editing && !hasStarted && !hasCompleted && (
                        <StartSessionButton workoutPlanId={workoutPlanId} workoutDayId={workoutDayId} />
                    )}
                </div>
            </PhotoCard>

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
                    {sortedExercises.length > 0 && (
                        <Card className="animate-rise gap-3 px-5 [animation-delay:80ms]">
                            <h2 className="mb-2 text-xl font-semibold tracking-tight">Exercícios</h2>
                            {sortedExercises.map((exercise, i) => (
                                <div
                                    key={exercise.id}
                                    className="flex items-center gap-3 rounded-2xl bg-tile p-3 ring-1 ring-border"
                                >
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-sm font-semibold text-orange-700 tabular-nums dark:bg-orange-500/15 dark:text-orange-300">
                                        {i + 1}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-medium">{exercise.name}</p>
                                        <p className="flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
                                            {exercise.sets} séries × {exercise.reps} reps
                                            <span className="flex items-center gap-1">
                                                <Timer className="size-3.5" aria-label="Descanso" />
                                                {exercise.restTimeInSeconds}s
                                            </span>
                                        </p>
                                    </div>
                                    <ExerciseHelpButton exerciseName={exercise.name} />
                                </div>
                            ))}
                        </Card>
                    )}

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
        </PageShell>
    )
}
