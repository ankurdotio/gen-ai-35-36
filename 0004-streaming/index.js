import { ChatGroq } from "@langchain/groq"
import { createAgent } from "langchain"
import { createEvent, listEvents } from "./tools.js"
import dotenv from "dotenv"

dotenv.config()

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b"
})

const agent = createAgent({
    model: model,
    tools: [ createEvent, listEvents ]
})

const stream = await agent.stream(
    {
        messages: [
            {
                role: "user",
                content: "Write an essay on INDIA."
            }
        ]
    },
    {
        streamMode: "messages"
    }
)

for await (const [ token, metadata ] of stream) {
    process.stdout.write(token.content)
}
