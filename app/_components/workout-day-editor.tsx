"use client"

import { useEffect, useMemo, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Plus, X, Timer } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import type { LibraryExercise } from "@/app/_lib/exercise-labels"
import { saveWorkoutDay } from "@/app/workout/[workoutPlanId]/[workoutDayId]/actions"
import { ExercisePickerDrawer } from "./exercise-picker-drawer"
import { ExerciseFormDrawer } from "./exercise-form-drawer"

// Defaults for exercises added here; sets, reps and rest aren't editable in this screen.
const NEW_EXERCISE_DEFAULTS = { sets: 3, reps: 10, restTimeInSeconds: 60 }

interface DraftExercise {
    // Stable React key: the plan row id for kept exercises, a local id for new ones.
    key: string
    id?: string
    exerciseId?: string
    name: string
    sets: number
    reps: number
    restTimeInSeconds: number
}

interface WorkoutDayEditorProps {
    workoutPlanId: string
    workoutDayId: string
    initialName: string
    initialExercises: Array<{ id: string; name: string; sets: number; reps: number; restTimeInSeconds: number }>
    library: LibraryExercise[]
}

// Edits a day locally (name, add/remove exercises) and saves everything in one request.
export function WorkoutDayEditor({
    workoutPlanId,
    workoutDayId,
    initialName,
    initialExercises,
    library,
}: WorkoutDayEditorProps) {
    const router = useRouter()
    const dayUrl = `/workout/${workoutPlanId}/${workoutDayId}`
    const [name, setName] = useState(initialName)
    const [exercises, setExercises] = useState<DraftExercise[]>(() =>
        initialExercises.map((exercise) => ({ key: exercise.id, ...exercise })),
    )
    const [pickerOpen, setPickerOpen] = useState(false)
    const [formOpen, setFormOpen] = useState(false)
    const [hasError, setHasError] = useState(false)
    const [isPending, startTransition] = useTransition()

    const isDirty = useMemo(
        () =>
            name.trim() !== initialName ||
            exercises.length !== initialExercises.length ||
            exercises.some((exercise, index) => exercise.id !== initialExercises[index]?.id),
        [name, exercises, initialName, initialExercises],
    )
    const canSave = isDirty && name.trim().length > 0 && exercises.length > 0 && !isPending

    // Warn before leaving the page (reload, closing the tab) with unsaved changes.
    useEffect(() => {
        if (!isDirty) return
        const warn = (event: BeforeUnloadEvent) => event.preventDefault()
        window.addEventListener("beforeunload", warn)
        return () => window.removeEventListener("beforeunload", warn)
    }, [isDirty])

    function addFromLibrary(exercise: LibraryExercise) {
        setExercises((current) => [
            ...current,
            { key: crypto.randomUUID(), exerciseId: exercise.id, name: exercise.name, ...NEW_EXERCISE_DEFAULTS },
        ])
        setPickerOpen(false)
    }

    function remove(key: string) {
        setExercises((current) => current.filter((exercise) => exercise.key !== key))
    }

    function cancel() {
        if (isDirty && !window.confirm("Descartar as alterações?")) return
        router.replace(dayUrl)
    }

    function save() {
        setHasError(false)
        startTransition(async () => {
            const result = await saveWorkoutDay(workoutPlanId, workoutDayId, {
                name: name.trim(),
                exercises: exercises.map(({ id, exerciseId, sets, reps, restTimeInSeconds }) =>
                    id ? { id, sets, reps, restTimeInSeconds } : { exerciseId, sets, reps, restTimeInSeconds },
                ),
            })
            if (result.error) {
                setHasError(true)
                return
            }
            router.replace(dayUrl)
        })
    }

    return (
        <>
            <Card className="gap-2 px-5">
                <Label htmlFor="workout-day-name">Nome do treino</Label>
                <Input
                    id="workout-day-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Ex: Superior A - Peito e Costas"
                />
            </Card>

            <Card className="gap-3 px-5">
                <h2 className="mb-2 text-xl font-semibold tracking-tight">Exercícios ({exercises.length})</h2>

                {exercises.map((exercise) => (
                    <div
                        key={exercise.key}
                        className="flex items-center gap-2 rounded-2xl bg-tile py-3 pl-4 pr-2 ring-1 ring-border"
                    >
                        <div className="flex flex-1 flex-col gap-1">
                            <p className="font-medium">{exercise.name}</p>
                            <span className="flex items-center gap-1 text-sm text-muted-foreground">
                                {exercise.sets} séries × {exercise.reps} reps ·
                                <Timer className="h-3 w-3" />
                                {exercise.restTimeInSeconds}s
                                {!exercise.id && <Badge variant="next" className="ml-1">Novo</Badge>}
                            </span>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon-lg"
                            className="size-11 text-muted-foreground hover:text-destructive"
                            onClick={() => remove(exercise.key)}
                            aria-label={`Remover ${exercise.name}`}
                        >
                            <X />
                        </Button>
                    </div>
                ))}

                <Button
                    variant="outline"
                    className="h-12 border-dashed"
                    onClick={() => setPickerOpen(true)}
                >
                    <Plus />
                    Adicionar exercício
                </Button>

                {exercises.length === 0 && (
                    <p className="text-center text-xs text-muted-foreground">
                        Um dia de treino precisa de pelo menos 1 exercício. Para folgar, use a Agenda e transforme o
                        dia em descanso.
                    </p>
                )}
            </Card>

            {/* Takes the place of the bottom navigation while editing, so Save/Cancel are always in reach. */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/90 px-4 pt-3 backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                {hasError && (
                    <p className="mb-2 text-center text-sm text-destructive">
                        Não foi possível salvar. Tente novamente.
                    </p>
                )}
                <div className="mx-auto flex max-w-lg gap-3">
                    <Button
                        variant="outline"
                        className="h-12 flex-1"
                        onClick={cancel}
                        disabled={isPending}
                    >
                        Cancelar
                    </Button>
                    <Button className="h-12 flex-1" onClick={save} disabled={!canSave}>
                        {isPending ? "Salvando..." : "Salvar"}
                    </Button>
                </div>
            </div>

            <ExercisePickerDrawer
                open={pickerOpen}
                onOpenChange={setPickerOpen}
                exercises={library}
                onPick={addFromLibrary}
                onCreateNew={() => {
                    setPickerOpen(false)
                    setFormOpen(true)
                }}
            />

            {/* A new exercise is saved to the library right away, then added to this day's draft. */}
            <ExerciseFormDrawer open={formOpen} onOpenChange={setFormOpen} onSaved={addFromLibrary} />
        </>
    )
}
