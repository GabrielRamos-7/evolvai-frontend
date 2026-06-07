"use client"

import { useChatDrawer } from "../_lib/use-chat-drawer"

export function BoraButton() {
    const { openChat } = useChatDrawer()

    return (
        <button
            type="button"
            onClick={openChat}
            className="w-fit rounded-full bg-accent-orange px-5 py-1.5 text-sm font-semibold text-accent-orange-foreground"
        >
            Bora!
        </button>
    )
}
