import { Clock, Dumbbell } from "lucide-react"

interface WorkoutMetaProps {
    duration: string
    exercisesCount: number
}

// Duration and exercise count, as shown over a workout cover photo.
export function WorkoutMeta({ duration, exercisesCount }: WorkoutMetaProps) {
    return (
        <div className="mt-1 flex items-center gap-3 text-sm text-stone-200">
            <span className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden />
                {duration}
            </span>
            <span className="flex items-center gap-1.5">
                <Dumbbell className="size-4" aria-hidden />
                {exercisesCount} {exercisesCount === 1 ? "exercício" : "exercícios"}
            </span>
        </div>
    )
}
