import { cookies } from "next/headers"

export const TIME_ZONE_COOKIE = "tz"
const DEFAULT_TIME_ZONE = "UTC"

/** Returns `value` if it is a valid IANA timezone, otherwise "UTC". */
export function resolveTimeZone(value: string | undefined): string {
    if (!value || value.length > 64) return DEFAULT_TIME_ZONE
    try {
        new Intl.DateTimeFormat("en-CA", { timeZone: value })
        return value
    } catch {
        return DEFAULT_TIME_ZONE
    }
}

/**
 * The user's IANA timezone (e.g. "America/Sao_Paulo"), as reported by their
 * browser through the `tz` cookie (see TimezoneSync). Server-side only. Falls
 * back to UTC on the very first request, before the cookie exists.
 */
export async function getUserTimeZone(): Promise<string> {
    const store = await cookies()
    return resolveTimeZone(store.get(TIME_ZONE_COOKIE)?.value)
}

/** Today's calendar date (YYYY-MM-DD) in the given timezone. */
export function todayIn(timeZone: string): string {
    // The en-CA locale formats dates as YYYY-MM-DD.
    return new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date())
}
