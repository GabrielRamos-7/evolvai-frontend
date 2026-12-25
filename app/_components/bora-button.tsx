"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChatDrawer } from "../_lib/use-chat-drawer"

export function BoraButton() {
    const { openChat } = useChatDrawer()

    return (
        <Button
            onClick={openChat}
            className="h-11 shrink-0 rounded-full bg-white px-5 text-stone-900 shadow-md hover:bg-stone-100"
        >
            Bora!
            <ArrowRight />
        </Button>
    )
}
