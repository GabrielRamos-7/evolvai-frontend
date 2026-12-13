import type { ReactNode } from "react"
import { EQUIPMENT_LABELS, MUSCLE_LABELS, type LibraryExercise } from "@/app/_lib/exercise-labels"

interface ExerciseListItemProps {
    exercise: LibraryExercise
    onSelect: (exercise: LibraryExercise) => void
    // Shown at the end of the tappable area (e.g. a chevron or a plus sign).
    selectIcon?: ReactNode
    // A separate control next to the row (e.g. a delete button).
    action?: ReactNode
}

export function ExerciseListItem({ exercise, onSelect, selectIcon, action }: ExerciseListItemProps) {
    return (
        <div className="flex items-center gap-1 rounded-xl border border-border">
            <button
                type="button"
                onClick={() => onSelect(exercise)}
                className="flex min-h-16 flex-1 items-center gap-3 px-4 py-3 text-left active:bg-muted/60"
            >
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="text-base font-semibold text-foreground">{exercise.name}</span>
                    <div className="flex flex-wrap gap-1">
                        {exercise.muscles.map((muscle) => (
                            <span
                                key={muscle}
                                className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                            >
                                {MUSCLE_LABELS[muscle]}
                            </span>
                        ))}
                        <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                            {EQUIPMENT_LABELS[exercise.equipment]}
                        </span>
                    </div>
                </div>
                {selectIcon && <span className="shrink-0 text-muted-foreground">{selectIcon}</span>}
            </button>
            {action && <div className="shrink-0 pr-2">{action}</div>}
        </div>
    )
}
