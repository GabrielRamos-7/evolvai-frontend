"use client"

import { useEffect, useState, useTransition } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
    EQUIPMENT_LABELS,
    EQUIPMENTS,
    MECHANIC_LABELS,
    MECHANICS,
    MUSCLE_LABELS,
    REGION_LABELS,
    REGION_MUSCLES,
    REGIONS,
    type ExerciseRegion,
    type LibraryExercise,
} from "@/app/_lib/exercise-labels"
import { addExercise, editExercise } from "@/app/exercises/actions"

const formSchema = z.object({
    name: z.string().trim().min(1, "Dê um nome ao exercício"),
    region: z.enum(REGIONS, "Escolha a região"),
    // The chips only offer muscles of the chosen region, so no per-value check here.
    muscles: z.array(z.string()).min(1, "Escolha pelo menos um músculo"),
    equipment: z.enum(EQUIPMENTS, "Escolha o equipamento"),
    mechanic: z.enum(MECHANICS, "Escolha o tipo"),
})

type FormValues = z.input<typeof formSchema>

interface ExerciseFormDrawerProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    // The exercise being edited; omitted to create a new one.
    exercise?: LibraryExercise | null
    onSaved?: (exercise: LibraryExercise) => void
}

function defaultsFor(exercise?: LibraryExercise | null): FormValues {
    return exercise
        ? {
              name: exercise.name,
              region: exercise.region,
              muscles: exercise.muscles,
              equipment: exercise.equipment,
              mechanic: exercise.mechanic,
          }
        : ({ name: "", muscles: [] } as unknown as FormValues)
}

export function ExerciseFormDrawer({ open, onOpenChange, exercise, onSaved }: ExerciseFormDrawerProps) {
    const [hasError, setHasError] = useState(false)
    const [isPending, startTransition] = useTransition()
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: defaultsFor(exercise),
    })

    // Start from the right values each time the drawer opens.
    useEffect(() => {
        if (open) form.reset(defaultsFor(exercise))
    }, [open, exercise, form])

    function handleOpenChange(next: boolean) {
        if (!next) setHasError(false)
        onOpenChange(next)
    }

    const region = useWatch({ control: form.control, name: "region" }) as ExerciseRegion | undefined

    function onSubmit(values: FormValues) {
        const payload = formSchema.parse(values) as Parameters<typeof addExercise>[0]
        setHasError(false)
        startTransition(async () => {
            const result = exercise ? await editExercise(exercise.id, payload) : await addExercise(payload)
            if (result.error) {
                setHasError(true)
                return
            }
            onSaved?.(result.exercise)
            onOpenChange(false)
        })
    }

    return (
        <Drawer open={open} onOpenChange={handleOpenChange}>
            <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
                <DrawerHeader className="text-left">
                    <DrawerTitle>{exercise ? "Editar exercício" : "Novo exercício"}</DrawerTitle>
                    <DrawerDescription>Escolha a região e os músculos trabalhados.</DrawerDescription>
                </DrawerHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
                        <div className="flex flex-col gap-5 overflow-y-auto px-5 pb-5">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nome</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Supino Reto" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="region"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Região</FormLabel>
                                        <FormControl>
                                            <ToggleGroup
                                                type="single"
                                                variant="chip"
                                                size="lg"
                                                spacing={2}
                                                value={field.value ?? ""}
                                                onValueChange={(value) => {
                                                    if (!value) return
                                                    field.onChange(value)
                                                    // Muscles must belong to the region: drop the ones that don't.
                                                    const allowed = REGION_MUSCLES[value as ExerciseRegion] as string[]
                                                    form.setValue(
                                                        "muscles",
                                                        form.getValues("muscles").filter((m) => allowed.includes(m)),
                                                    )
                                                }}
                                                className="flex-wrap"
                                            >
                                                {REGIONS.map((r) => (
                                                    <ToggleGroupItem key={r} value={r}>
                                                        {REGION_LABELS[r]}
                                                    </ToggleGroupItem>
                                                ))}
                                            </ToggleGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="muscles"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Músculos</FormLabel>
                                        {region ? (
                                            <FormControl>
                                                <ToggleGroup
                                                    type="multiple"
                                                    variant="chip"
                                                    size="lg"
                                                    spacing={2}
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    className="flex-wrap"
                                                >
                                                    {REGION_MUSCLES[region].map((m) => (
                                                        <ToggleGroupItem key={m} value={m}>
                                                            {MUSCLE_LABELS[m]}
                                                        </ToggleGroupItem>
                                                    ))}
                                                </ToggleGroup>
                                            </FormControl>
                                        ) : (
                                            <p className="text-sm text-muted-foreground">Escolha a região primeiro.</p>
                                        )}
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="equipment"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Equipamento</FormLabel>
                                        <FormControl>
                                            <ToggleGroup
                                                type="single"
                                                variant="chip"
                                                size="lg"
                                                spacing={2}
                                                value={field.value ?? ""}
                                                onValueChange={(value) => value && field.onChange(value)}
                                                className="flex-wrap"
                                            >
                                                {EQUIPMENTS.map((e) => (
                                                    <ToggleGroupItem key={e} value={e}>
                                                        {EQUIPMENT_LABELS[e]}
                                                    </ToggleGroupItem>
                                                ))}
                                            </ToggleGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="mechanic"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Tipo</FormLabel>
                                        <FormControl>
                                            <ToggleGroup
                                                type="single"
                                                variant="chip"
                                                size="lg"
                                                spacing={2}
                                                value={field.value ?? ""}
                                                onValueChange={(value) => value && field.onChange(value)}
                                                className="flex-wrap"
                                            >
                                                {MECHANICS.map((m) => (
                                                    <ToggleGroupItem key={m} value={m}>
                                                        {MECHANIC_LABELS[m]}
                                                    </ToggleGroupItem>
                                                ))}
                                            </ToggleGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <DrawerFooter className="border-t border-border pb-[max(1rem,env(safe-area-inset-bottom))]">
                            {hasError && (
                                <p className="text-center text-sm text-destructive">
                                    Não foi possível salvar o exercício. Tente novamente.
                                </p>
                            )}
                            <Button type="submit" size="lg" disabled={isPending}>
                                {isPending ? "Salvando..." : exercise ? "Salvar alterações" : "Criar exercício"}
                            </Button>
                        </DrawerFooter>
                    </form>
                </Form>
            </DrawerContent>
        </Drawer>
    )
}
