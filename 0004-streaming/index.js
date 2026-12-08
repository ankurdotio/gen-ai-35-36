import { ChatGroq } from "@langchain/groq"
import { createAgent, AIMessageChunk, HumanMessage } from "langchain"
import { createEvent, listEvents } from "./tools.js"
import dotenv from "dotenv"
import readline from "readline/promises"


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

dotenv.config()

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b"
})

const agent = createAgent({
    model: model,
    tools: [ createEvent, listEvents ]
})

let messages = []



while (true) {

    const userInput = await rl.question("You: ")

    // messages.push({
    //     role: "user",
    //     content: userInput
    // })

    messages.push(new HumanMessage(userInput))

    const stream = await agent.stream(
        {
            messages: messages
        },
        {
            streamMode: [ "messages", "values" ]
        }
    )

    for await (const [ streamMode, chunk ] of stream) {
        if (streamMode === "messages") {
            const [ token, metadata ] = chunk
            if (token instanceof AIMessageChunk)
                process.stdout.write(token.content)
        }

        if (streamMode === "values") {
            messages = chunk.messages
        }
    }
}
