"use client"

import { useTransition } from "react"
import { Check, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { startSession, completeSession } from "./actions"

interface StartSessionButtonProps {
    workoutPlanId: string
    workoutDayId: string
}

export function StartSessionButton({ workoutPlanId, workoutDayId }: StartSessionButtonProps) {
    const [isPending, startTransition] = useTransition()

    return (
        <Button
            disabled={isPending}
            onClick={() => startTransition(async () => { await startSession(workoutPlanId, workoutDayId) })}
            className="h-11 rounded-full bg-white px-5 text-stone-900 shadow-md hover:bg-stone-100"
        >
            <Play />
            {isPending ? "Iniciando..." : "Iniciar"}
        </Button>
    )
}

interface CompleteSessionButtonProps {
    workoutPlanId: string
    workoutDayId: string
    sessionId: string
}

export function CompleteSessionButton({ workoutPlanId, workoutDayId, sessionId }: CompleteSessionButtonProps) {
    const [isPending, startTransition] = useTransition()

    return (
        <Button
            disabled={isPending}
            onClick={() => startTransition(async () => { await completeSession(workoutPlanId, workoutDayId, sessionId) })}
            size="lg"
            className="w-full"
        >
            <Check />
            {isPending ? "Finalizando..." : "Marcar como concluído"}
        </Button>
    )
}

export function CompletedButton() {
    return (
        <Button
            disabled
            size="lg"
            className="w-full bg-emerald-100 text-emerald-700 disabled:opacity-100 dark:bg-emerald-500/15 dark:text-emerald-300"
        >
            <Check />
            Concluído
        </Button>
    )
}
