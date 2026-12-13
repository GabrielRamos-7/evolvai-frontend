"use client"

import { useState, useTransition } from "react"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { makeDayRest } from "@/app/workouts/actions"

interface MakeDayRestButtonProps {
    workoutPlanId: string
    workoutDayId: string
    dayName: string
}

export function MakeDayRestButton({ workoutPlanId, workoutDayId, dayName }: MakeDayRestButtonProps) {
    const [open, setOpen] = useState(false)
    const [hasError, setHasError] = useState(false)
    const [isPending, startTransition] = useTransition()

    function handleConfirm() {
        startTransition(async () => {
            const result = await makeDayRest(workoutPlanId, workoutDayId)
            if (result.error) {
                setHasError(true)
                return
            }
            setOpen(false)
        })
    }

    return (
        <AlertDialog
            open={open}
            onOpenChange={(next) => {
                setOpen(next)
                if (next) setHasError(false)
            }}
        >
            <AlertDialogTrigger asChild>
                <Button
                    variant="destructive"
                    size="icon-sm"
                    className="rounded-full"
                    aria-label={`Transformar ${dayName} em descanso`}
                >
                    <Trash2 />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Transformar em dia de descanso?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Os exercícios de &quot;{dayName}&quot; serão removidos e o dia passará a ser de descanso.
                        {hasError && (
                            <span className="mt-2 block text-destructive">
                                Não foi possível atualizar o dia. Tente novamente.
                            </span>
                        )}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isPending}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        disabled={isPending}
                        onClick={(event) => {
                            // Keep the dialog open until the request finishes.
                            event.preventDefault()
                            handleConfirm()
                        }}
                    >
                        {isPending ? "Removendo..." : "Confirmar"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
