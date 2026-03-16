
import { redirect } from "next/navigation"
import { authClient } from "./_lib/auth-client"
import { getHomeData } from "./_lib/api/fetch_generated"
import dayjs from "dayjs"
import { headers } from "next/headers"

export default async function Home() {
    const session = await authClient.getSession({
        fetchOptions: {
            headers: await headers(),
        }
    })

    
    if (!session.data?.user) redirect("/auth")

    const homeData = await getHomeData(dayjs().format("YYYY-MM-DD"))
    
    console.log(homeData)
    return (
        <div className="flex min-h-screen items-center justify-center bg-black text-white">
            <h1 className="text-2xl font-semibold">Bem-vindo, {session.data?.user?.name}</h1>
        </div>
    )
}
