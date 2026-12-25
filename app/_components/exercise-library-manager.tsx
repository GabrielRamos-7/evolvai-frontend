"use client"

import { useState } from "react"
import { ChevronRight, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { LibraryExercise } from "@/app/_lib/exercise-labels"
import { ExerciseLibrary } from "./exercise-library"
import { ExerciseFormDrawer } from "./exercise-form-drawer"
import { DeleteExerciseButton } from "./delete-exercise-button"

interface ExerciseLibraryManagerProps {
    exercises: LibraryExercise[]
}

// The /exercises page: tap a row to edit, trash icon to delete, "+" to create.
export function ExerciseLibraryManager({ exercises }: ExerciseLibraryManagerProps) {
    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState<LibraryExercise | null>(null)

    return (
        <>
            <Card className="animate-rise px-5">
                <ExerciseLibrary
                    exercises={exercises}
                    onSelect={(exercise) => {
                        setEditing(exercise)
                        setFormOpen(true)
                    }}
                    selectIcon={<ChevronRight className="h-5 w-5" />}
                    renderAction={(exercise) => (
                        <DeleteExerciseButton exerciseId={exercise.id} exerciseName={exercise.name} />
                    )}
                />
            </Card>

            <button
                type="button"
                onClick={() => {
                    setEditing(null)
                    setFormOpen(true)
                }}
                aria-label="Novo exercício"
                className="fixed right-[max(1.25rem,calc(50%-15rem))] bottom-28 z-40 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-media transition-transform hover:scale-105 active:scale-95"
            >
                <Plus className="h-6 w-6" />
            </button>

            <ExerciseFormDrawer open={formOpen} onOpenChange={setFormOpen} exercise={editing} />
        </>
    )
}
