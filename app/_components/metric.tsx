interface MetricProps {
    // null renders a placeholder dash.
    value: string | null
    unit?: string
}

export function Metric({ value, unit }: MetricProps) {
    if (value == null) {
        return <p className="mt-3 text-2xl font-semibold tracking-tight text-muted-foreground/50">—</p>
    }
    return (
        <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums">
            {value}
            {unit && <span className="ml-1 text-base font-medium text-muted-foreground">{unit}</span>}
        </p>
    )
}
