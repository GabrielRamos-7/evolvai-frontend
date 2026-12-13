"use server"

import { revalidatePath } from "next/cache"
import { startWorkoutSession, updateWorkoutDay, updateWorkoutSession } from "@/app/_lib/api/fetch_generated"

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

export interface SaveWorkoutDayInput {
    name: string
    // The day's complete list, in order. Kept exercises carry their `id` (and no
    // exerciseId, so the API keeps their current exercise, name and weight); new
    // ones carry the library `exerciseId`. Exercises left out are removed.
    exercises: Array<{
        id?: string
        exerciseId?: string
        sets: number
        reps: number
        restTimeInSeconds: number
    }>
}

// Saves every change made in the editor in a single request.
export async function saveWorkoutDay(workoutPlanId: string, workoutDayId: string, input: SaveWorkoutDayInput) {
    const response = await updateWorkoutDay(workoutPlanId, workoutDayId, {
        name: input.name,
        exercises: input.exercises.map((exercise, index) => ({ ...exercise, order: index + 1 })),
    })

    if (response.status !== 200) {
        return { error: true }
    }

    revalidatePath(`/workout/${workoutPlanId}/${workoutDayId}`)
    revalidatePath("/workouts")
    revalidatePath("/")
    return { error: false }
}
