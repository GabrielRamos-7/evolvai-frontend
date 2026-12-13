import type {
    ListExercises200Item,
    ListExercises200ItemEquipment,
    ListExercises200ItemMechanic,
    ListExercises200ItemMusclesItem,
    ListExercises200ItemRegion,
} from "./api/fetch_generated"

export type LibraryExercise = ListExercises200Item
export type ExerciseRegion = ListExercises200ItemRegion
export type ExerciseMuscle = ListExercises200ItemMusclesItem
export type ExerciseEquipment = ListExercises200ItemEquipment
export type ExerciseMechanic = ListExercises200ItemMechanic

export interface ExerciseFormValues {
    name: string
    region: ExerciseRegion
    muscles: ExerciseMuscle[]
    equipment: ExerciseEquipment
    mechanic: ExerciseMechanic
}

// Display order of the regions in filters and grouped lists.
export const REGIONS: ExerciseRegion[] = ["CHEST", "BACK", "SHOULDERS", "ARMS", "LEGS", "CORE"]

export const REGION_LABELS: Record<ExerciseRegion, string> = {
    CHEST: "Peito",
    BACK: "Costas",
    SHOULDERS: "Ombros",
    ARMS: "Braços",
    LEGS: "Pernas",
    CORE: "Core",
}

// Mirrors the API's src/lib/muscle-regions.ts: which muscles belong to which
// region. The API rejects muscles outside the region, so the form only offers these.
export const REGION_MUSCLES: Record<ExerciseRegion, ExerciseMuscle[]> = {
    CHEST: ["UPPER_CHEST", "MID_CHEST", "LOWER_CHEST"],
    BACK: ["LATS", "UPPER_BACK", "TRAPS", "LOWER_BACK"],
    SHOULDERS: ["FRONT_DELTS", "SIDE_DELTS", "REAR_DELTS"],
    ARMS: ["BICEPS", "TRICEPS", "FOREARMS"],
    LEGS: ["QUADS", "HAMSTRINGS", "GLUTES", "CALVES", "ADDUCTORS", "ABDUCTORS"],
    CORE: ["ABS", "OBLIQUES"],
}

export const MUSCLE_LABELS: Record<ExerciseMuscle, string> = {
    UPPER_CHEST: "Peitoral superior",
    MID_CHEST: "Peitoral médio",
    LOWER_CHEST: "Peitoral inferior",
    LATS: "Dorsais",
    UPPER_BACK: "Costas superiores",
    TRAPS: "Trapézio",
    LOWER_BACK: "Lombar",
    FRONT_DELTS: "Deltoide frontal",
    SIDE_DELTS: "Deltoide lateral",
    REAR_DELTS: "Deltoide posterior",
    BICEPS: "Bíceps",
    TRICEPS: "Tríceps",
    FOREARMS: "Antebraço",
    QUADS: "Quadríceps",
    HAMSTRINGS: "Posterior de coxa",
    GLUTES: "Glúteos",
    CALVES: "Panturrilha",
    ADDUCTORS: "Adutores",
    ABDUCTORS: "Abdutores",
    ABS: "Abdômen",
    OBLIQUES: "Oblíquos",
}

export const EQUIPMENTS: ExerciseEquipment[] = ["BARBELL", "DUMBBELL", "MACHINE", "CABLE", "BODYWEIGHT", "SMITH"]

export const EQUIPMENT_LABELS: Record<ExerciseEquipment, string> = {
    BARBELL: "Barra",
    DUMBBELL: "Halter",
    MACHINE: "Máquina",
    CABLE: "Polia",
    BODYWEIGHT: "Peso corporal",
    SMITH: "Smith",
}

export const MECHANICS: ExerciseMechanic[] = ["COMPOUND", "ISOLATION"]

export const MECHANIC_LABELS: Record<ExerciseMechanic, string> = {
    COMPOUND: "Composto",
    ISOLATION: "Isolado",
}
