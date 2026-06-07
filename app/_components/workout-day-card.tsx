import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Clock, Dumbbell } from "lucide-react"

interface WorkoutDayCardProps {
    name: string
    weekDay: string
    isRest: boolean
    estimatedDurationInSeconds: number
    exercisesCount: number
    coverImageUrl?: string
    workoutPlanId?: string
    workoutDayId?: string
}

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

export function WorkoutDayCard({
    name,
    weekDay,
    isRest,
    estimatedDurationInSeconds,
    exercisesCount,
    coverImageUrl,
    workoutPlanId,
    workoutDayId,
}: WorkoutDayCardProps) {
    if (isRest) {
        return (
            <div className="flex items-center justify-between px-5 py-3">
                <span className="text-sm font-medium text-muted-foreground">{WEEKDAY_LABELS[weekDay] ?? weekDay}</span>
                <span className="text-sm text-muted-foreground/60">Descanso</span>
            </div>
        )
    }

    const card = (
        <div className="relative h-[200px] w-full overflow-hidden rounded-2xl">
            {coverImageUrl ? (
                <Image
                    src={coverImageUrl}
                    alt={name}
                    fill
                    className="object-cover"
                    unoptimized
                />
            ) : (
                <div className="absolute inset-0 bg-foreground" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div>
                    <Badge className="bg-primary text-primary-foreground">
                        {WEEKDAY_LABELS[weekDay] ?? weekDay}
                    </Badge>
                </div>
                <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-semibold text-background">{name}</h3>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-background/80">
                            <Clock className="h-4 w-4" />
                            <span className="text-xs">{formatDuration(estimatedDurationInSeconds)}</span>
                        </div>
                        <div className="flex items-center gap-1 text-background/80">
                            <Dumbbell className="h-4 w-4" />
                            <span className="text-xs">{exercisesCount} exercícios</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

    if (workoutPlanId && workoutDayId) {
        return <Link href={`/workout/${workoutPlanId}/${workoutDayId}`}>{card}</Link>
    }

    return card
}
