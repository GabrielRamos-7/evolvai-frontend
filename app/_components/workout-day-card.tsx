import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Moon } from "lucide-react"
import { formatDuration, WEEKDAY_LABELS } from "../_lib/format"
import { IconTile } from "./icon-tile"
import { MakeDayRestButton } from "./make-day-rest-button"
import { PhotoCard } from "./photo-card"
import { WorkoutMeta } from "./workout-meta"

interface WorkoutDayCardProps {
    name: string
    weekDay: string
    isRest: boolean
    estimatedDurationInSeconds: number
    exercisesCount: number
    coverImageUrl?: string
    workoutPlanId?: string
    workoutDayId?: string
    isToday?: boolean
    // Edit mode: shows a button to turn the day into a rest day instead of linking to it.
    editing?: boolean
}

export function WorkoutDayCard({
    name,
    weekDay,
    isRest,
    estimatedDurationInSeconds,
    exercisesCount,
    coverImageUrl,
    workoutPlanId,
    workoutDayId,
    isToday = false,
    editing = false,
}: WorkoutDayCardProps) {
    const weekDayLabel = WEEKDAY_LABELS[weekDay] ?? weekDay

    if (isRest) {
        return (
            <div className="flex items-center gap-4 rounded-3xl bg-card p-4 shadow-card">
                <IconTile icon={Moon} tone="indigo" />
                <div className="flex-1">
                    <p className="font-medium">{weekDayLabel}</p>
                    <p className="text-sm text-muted-foreground">Dia de recuperar</p>
                </div>
                {isToday && <Badge variant="next">Hoje</Badge>}
                <Badge variant="pending">Descanso</Badge>
            </div>
        )
    }

    const isLink = !editing && workoutPlanId && workoutDayId

    const card = (
        <PhotoCard src={coverImageUrl} alt={name} unoptimized>
            <div className="flex items-start justify-between">
                <div className="flex gap-1.5">
                    <Badge className="bg-stone-900/50 text-stone-100 backdrop-blur-sm">{weekDayLabel}</Badge>
                    {isToday && <Badge className="bg-orange-100 text-orange-700">Hoje</Badge>}
                </div>
                {editing && workoutPlanId && workoutDayId && (
                    <MakeDayRestButton workoutPlanId={workoutPlanId} workoutDayId={workoutDayId} dayName={name} />
                )}
            </div>
            <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                    <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
                    <WorkoutMeta duration={formatDuration(estimatedDurationInSeconds)} exercisesCount={exercisesCount} />
                </div>
                {isLink && (
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-stone-900 shadow-md">
                        <ArrowRight className="size-5" aria-hidden />
                    </span>
                )}
            </div>
        </PhotoCard>
    )

    // In edit mode the card is not a link, so tapping the button does not navigate.
    if (isLink) {
        return (
            <Link href={`/workout/${workoutPlanId}/${workoutDayId}`} className="block rounded-3xl">
                {card}
            </Link>
        )
    }

    return card
}
