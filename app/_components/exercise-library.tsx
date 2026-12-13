"use client"

import { useMemo, useState, type ReactNode } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
    MUSCLE_LABELS,
    REGION_LABELS,
    REGION_MUSCLES,
    REGIONS,
    type ExerciseMuscle,
    type ExerciseRegion,
    type LibraryExercise,
} from "@/app/_lib/exercise-labels"
import { ExerciseListItem } from "./exercise-list-item"

const ALL = "ALL"

const CHIP_CLASS =
    "h-9 rounded-full border border-border px-4 data-[spacing=0]:rounded-full data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"

interface ExerciseLibraryProps {
    exercises: LibraryExercise[]
    onSelect: (exercise: LibraryExercise) => void
    selectIcon?: ReactNode
    renderAction?: (exercise: LibraryExercise) => ReactNode
}

// Searchable list of the user's exercises, filtered by region and then muscle.
// The whole library is small, so filtering happens here, without new requests.
export function ExerciseLibrary({ exercises, onSelect, selectIcon, renderAction }: ExerciseLibraryProps) {
    const [query, setQuery] = useState("")
    const [region, setRegion] = useState<ExerciseRegion | typeof ALL>(ALL)
    const [muscle, setMuscle] = useState<ExerciseMuscle | typeof ALL>(ALL)

    const groups = useMemo(() => {
        const normalizedQuery = normalize(query.trim())
        const filtered = exercises.filter(
            (exercise) =>
                (region === ALL || exercise.region === region) &&
                (muscle === ALL || exercise.muscles.includes(muscle)) &&
                (!normalizedQuery || normalize(exercise.name).includes(normalizedQuery)),
        )
        return REGIONS.map((r) => ({
            region: r,
            items: filtered
                .filter((exercise) => exercise.region === r)
                .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
        })).filter((group) => group.items.length > 0)
    }, [exercises, query, region, muscle])

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
                <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Buscar exercício"
                        className="h-11 rounded-full pl-9"
                        type="search"
                    />
                </div>

                <ToggleGroup
                    type="single"
                    spacing={2}
                    value={region}
                    onValueChange={(value) => {
                        if (!value) return
                        setRegion(value as ExerciseRegion | typeof ALL)
                        setMuscle(ALL)
                    }}
                    className="-mx-5 w-auto max-w-none overflow-x-auto px-5 pb-1 [scrollbar-width:none]"
                >
                    <ToggleGroupItem value={ALL} className={CHIP_CLASS}>
                        Todos
                    </ToggleGroupItem>
                    {REGIONS.map((r) => (
                        <ToggleGroupItem key={r} value={r} className={CHIP_CLASS}>
                            {REGION_LABELS[r]}
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>

                {region !== ALL && (
                    <ToggleGroup
                        type="single"
                        spacing={2}
                        value={muscle}
                        onValueChange={(value) => {
                            if (value) setMuscle(value as ExerciseMuscle | typeof ALL)
                        }}
                        className="-mx-5 w-auto max-w-none overflow-x-auto px-5 pb-1 [scrollbar-width:none]"
                    >
                        <ToggleGroupItem value={ALL} size="sm" className={CHIP_CLASS}>
                            Todos os músculos
                        </ToggleGroupItem>
                        {REGION_MUSCLES[region].map((m) => (
                            <ToggleGroupItem key={m} value={m} size="sm" className={CHIP_CLASS}>
                                {MUSCLE_LABELS[m]}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                )}
            </div>

            {groups.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">Nenhum exercício encontrado.</p>
            ) : (
                groups.map((group) => (
                    <section key={group.region} className="flex flex-col gap-2">
                        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            {REGION_LABELS[group.region]} · {group.items.length}
                        </h2>
                        {group.items.map((exercise) => (
                            <ExerciseListItem
                                key={exercise.id}
                                exercise={exercise}
                                onSelect={onSelect}
                                selectIcon={selectIcon}
                                action={renderAction?.(exercise)}
                            />
                        ))}
                    </section>
                ))
            )}
        </div>
    )
}

// Case- and accent-insensitive matching ("supino" finds "Supino", "elevacao" finds "Elevação").
function normalize(text: string) {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
}
