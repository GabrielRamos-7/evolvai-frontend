"use client"

import { useTransition } from "react"
import { startSession, completeSession } from "./actions"

interface StartSessionButtonProps {
    workoutPlanId: string
    workoutDayId: string
}

export function StartSessionButton({ workoutPlanId, workoutDayId }: StartSessionButtonProps) {
    const [isPending, startTransition] = useTransition()

    return (
        <button
            disabled={isPending}
            onClick={() => startTransition(async () => { await startSession(workoutPlanId, workoutDayId) })}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
        >
            {isPending ? "Iniciando..." : "Iniciar Treino"}
        </button>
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
        <button
            disabled={isPending}
            onClick={() => startTransition(async () => { await completeSession(workoutPlanId, workoutDayId, sessionId) })}
            className="w-full rounded-full border border-border py-3 text-sm font-semibold text-foreground disabled:opacity-50"
        >
            {isPending ? "Finalizando..." : "Marcar como concluído"}
        </button>
    )
}

export function CompletedButton() {
    return (
        <button
            disabled
            className="w-full rounded-full border border-border py-3 text-sm font-semibold text-muted-foreground"
        >
            Concluído
        </button>
    )
}
