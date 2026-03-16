import { defineConfig } from "orval"
import "dotenv/config";

export default defineConfig({
    fetch: {
        input: `${process.env.NEXT_PUBLIC_API_URL}/swagger.json`, 
        output: {
            target: "./app/_lib/api/fetch_generated/index.ts",
            client: "fetch",
            prettier: true,
            override: {
                mutator: {
                    path: "./app/_lib/fetch.ts",
                    name: "customFetch",
                },
            },
        },
    },
})