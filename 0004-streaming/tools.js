import { tool } from "langchain"
import fs from "fs/promises"
import * as z from "zod"

const events = JSON.parse(await fs.readFile("./events.json", "utf-8"))

export const createEvent = tool(
    async ({ date, description }) => {
        events.push({ date, description })
        await fs.writeFile("./events.json", JSON.stringify(events))
        return "Event created successfully"
    },
    {
        name: "createEvent",
        description: "Creates a new event in user's calendar.",
        schema: z.object({
            date: z.string(),
            description: z.string()
        })
    }
)

export const listEvents = tool(
    async ({ }) => {
        return await fs.readFile("./events.json", "utf-8")
    },
    {
        name: "listEvents",
        description: "Lists all events in user's calendar.",
        schema: z.object({})
    }
)