import { ChatGroq } from "@langchain/groq"
import { createAgent, AIMessageChunk } from "langchain"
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
                content: "Create an event on 5th feb 2027 for the wordpress INDIA and conference"
            }
        ]
    },
    {
        streamMode: [ "messages", "values" ]
    }
)

for await (const [ streamMode, chunk ] of stream) {
    if (streamMode === "messages") {
        process.stdout.write(chunk[ 0 ].content)
    }

    if (streamMode === "values") {
        console.log("[Values]")
        console.log(chunk)
    }
}
