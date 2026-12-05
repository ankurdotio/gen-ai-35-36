import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"
import { tool, createAgent } from "langchain"
import fs from "fs/promises"
import * as z from "zod"

dotenv.config()

const events = JSON.parse(await fs.readFile("events.json", "utf-8"))

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b"
})

const createEvent = tool(
    async ({ date, description }) => {
        events.push({ date, description })
        await fs.writeFile("events.json", JSON.stringify(events))
        return "Event created successfully"
    },
    {
        name: "createEvent",
        description: "Create new event in user's calendar",
        schema: z.object({
            date: z.string(),
            description: z.string()
        })
    }
)

const listEvents = tool(
    async ({ }) => {
        return await fs.readFile("events.json", "utf-8")
    },
    {
        name: "listEvents",
        description: "List all events in user's calendar",
        schema: z.object({})
    }
)

const agent = createAgent({
    model: model,
    tools: [ createEvent, listEvents ]
})


const response = await agent.invoke({
    messages: [
        {
            role: "human",
            content: "List all the events of mine."
        }
    ]
})

console.log(response)