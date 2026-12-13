"use server"

import { revalidatePath } from "next/cache"
import { updateWorkoutDay } from "@/app/_lib/api/fetch_generated"

// "Deleting" a day turns it into a rest day. The API requires a rest day to
// have no exercises and a duration of 0, so both are sent along with isRest.
export async function makeDayRest(workoutPlanId: string, workoutDayId: string) {
    const response = await updateWorkoutDay(workoutPlanId, workoutDayId, {
        isRest: true,
        estimatedDurationInSeconds: 0,
        exercises: [],
    })

    if (response.status !== 200) {
        return { error: true }
    }

    revalidatePath("/workouts")
    revalidatePath("/")
    revalidatePath(`/workout/${workoutPlanId}/${workoutDayId}`)
    return { error: false }
}
