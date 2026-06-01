"use server"

import { revalidatePath } from "next/cache"
import { startWorkoutSession, updateWorkoutSession } from "@/app/_lib/api/fetch_generated"

export async function startSession(workoutPlanId: string, workoutDayId: string) {
    const response = await startWorkoutSession(workoutPlanId, workoutDayId)

    if (response.status !== 201) {
        return { error: true }
    }

    revalidatePath(`/workout/${workoutPlanId}/${workoutDayId}`)
    return { error: false, sessionId: response.data.userWorkoutSessionId }
}

export async function completeSession(
    workoutPlanId: string,
    workoutDayId: string,
    sessionId: string,
) {
    const response = await updateWorkoutSession(workoutPlanId, workoutDayId, sessionId, {
        completedAt: new Date().toISOString(),
    })

    if (response.status !== 200) {
        return { error: true }
    }

    revalidatePath(`/workout/${workoutPlanId}/${workoutDayId}`)
    revalidatePath("/")
    return { error: false }
}
