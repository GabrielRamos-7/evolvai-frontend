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
import { removeExercise } from "@/app/exercises/actions"

interface DeleteExerciseButtonProps {
    exerciseId: string
    exerciseName: string
}

export function DeleteExerciseButton({ exerciseId, exerciseName }: DeleteExerciseButtonProps) {
    const [open, setOpen] = useState(false)
    const [hasError, setHasError] = useState(false)
    const [isPending, startTransition] = useTransition()

    function handleConfirm() {
        startTransition(async () => {
            const result = await removeExercise(exerciseId)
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
                    variant="ghost"
                    size="icon-lg"
                    className="size-11 text-muted-foreground hover:text-destructive"
                    aria-label={`Excluir ${exerciseName}`}
                >
                    <Trash2 />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Excluir exercício?</AlertDialogTitle>
                    <AlertDialogDescription>
                        &quot;{exerciseName}&quot; sairá da sua lista de exercícios. Planos que usam este exercício
                        mantêm o nome.
                        {hasError && (
                            <span className="mt-2 block text-destructive">
                                Não foi possível excluir. Tente novamente.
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
                        {isPending ? "Excluindo..." : "Excluir"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
