"use server"

import { revalidatePath } from "next/cache"
import { createExercise, deleteExercise, updateExercise } from "@/app/_lib/api/fetch_generated"
import type { ExerciseFormValues, LibraryExercise } from "@/app/_lib/exercise-labels"

type ExerciseResult = { error: true } | { error: false; exercise: LibraryExercise }

export async function addExercise(values: ExerciseFormValues): Promise<ExerciseResult> {
    const response = await createExercise(values)

    if (response.status !== 201) {
        return { error: true }
    }

    revalidatePath("/exercises")
    return { error: false, exercise: response.data }
}

export async function editExercise(exerciseId: string, values: ExerciseFormValues): Promise<ExerciseResult> {
    const response = await updateExercise(exerciseId, values)

    if (response.status !== 200) {
        return { error: true }
    }

    revalidatePath("/exercises")
    return { error: false, exercise: response.data }
}

export async function removeExercise(exerciseId: string) {
    const response = await deleteExercise(exerciseId)

    if (response.status !== 204) {
        return { error: true }
    }

    revalidatePath("/exercises")
    return { error: false }
}
