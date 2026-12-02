"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

const COOKIE_NAME = "tz"
const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

// Server components can't see the browser's timezone, so this reports it in a
// cookie (read by app/_lib/timezone.ts). When it is missing or has changed
// (first visit, or the user travelled), the page is refreshed once so the
// server renders with the right "today".
export function TimezoneSync() {
    const router = useRouter()

    useEffect(() => {
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
        if (!timeZone) return

        const current = document.cookie
            .split("; ")
            .find((c) => c.startsWith(`${COOKIE_NAME}=`))
            ?.slice(COOKIE_NAME.length + 1)

        if (current === timeZone) return

        document.cookie = `${COOKIE_NAME}=${timeZone}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`
        router.refresh()
    }, [router])

    return null
}
