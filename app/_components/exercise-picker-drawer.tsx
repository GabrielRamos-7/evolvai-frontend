"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import type { LibraryExercise } from "@/app/_lib/exercise-labels"
import { ExerciseLibrary } from "./exercise-library"

interface ExercisePickerDrawerProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    exercises: LibraryExercise[]
    onPick: (exercise: LibraryExercise) => void
    onCreateNew: () => void
}

// Bottom sheet to pick an exercise from the library, or create a new one.
export function ExercisePickerDrawer({ open, onOpenChange, exercises, onPick, onCreateNew }: ExercisePickerDrawerProps) {
    return (
        <Drawer open={open} onOpenChange={onOpenChange}>
            <DrawerContent className="data-[vaul-drawer-direction=bottom]:h-[92dvh] data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
                <DrawerHeader className="flex-row items-center justify-between gap-3 text-left">
                    <div className="flex flex-col gap-1">
                        <DrawerTitle>Adicionar exercício</DrawerTitle>
                        <DrawerDescription>Toque em um exercício para adicionar.</DrawerDescription>
                    </div>
                    <Button variant="outline" className="h-10 shrink-0 rounded-full" onClick={onCreateNew}>
                        <Plus />
                        Novo
                    </Button>
                </DrawerHeader>
                <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                    <ExerciseLibrary
                        exercises={exercises}
                        onSelect={onPick}
                        selectIcon={<Plus className="h-5 w-5 text-primary" />}
                    />
                </div>
            </DrawerContent>
        </Drawer>
    )
}
