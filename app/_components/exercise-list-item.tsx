import type { ReactNode } from "react"
import { Dumbbell } from "lucide-react"
import {
    EQUIPMENT_LABELS,
    MUSCLE_LABELS,
    type ExerciseRegion,
    type LibraryExercise,
} from "@/app/_lib/exercise-labels"
import { IconTile, type IconTone } from "./icon-tile"

const REGION_TONES: Record<ExerciseRegion, IconTone> = {
    CHEST: "rose",
    BACK: "blue",
    SHOULDERS: "amber",
    ARMS: "purple",
    LEGS: "orange",
    CORE: "emerald",
}

interface ExerciseListItemProps {
    exercise: LibraryExercise
    onSelect: (exercise: LibraryExercise) => void
    // Shown at the end of the tappable area (e.g. a chevron or a plus sign).
    selectIcon?: ReactNode
    // A separate control next to the row (e.g. a delete button).
    action?: ReactNode
}

export function ExerciseListItem({ exercise, onSelect, selectIcon, action }: ExerciseListItemProps) {
    const muscles = exercise.muscles.map((muscle) => MUSCLE_LABELS[muscle]).join(", ")

    return (
        <div className="flex items-center rounded-2xl bg-tile ring-1 ring-border">
            <button
                type="button"
                onClick={() => onSelect(exercise)}
                className="flex min-h-18 min-w-0 flex-1 items-center gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-accent"
            >
                <IconTile icon={Dumbbell} tone={REGION_TONES[exercise.region]} />
                <span className="min-w-0 flex-1">
                    <span className="block font-medium">{exercise.name}</span>
                    <span className="block text-sm text-muted-foreground">
                        {muscles} • {EQUIPMENT_LABELS[exercise.equipment]}
                    </span>
                </span>
                {selectIcon && <span className="shrink-0 text-muted-foreground">{selectIcon}</span>}
            </button>
            {action && <div className="shrink-0 pr-1">{action}</div>}
        </div>
    )
}
