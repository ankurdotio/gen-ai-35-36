import dotenv from 'dotenv';
import { ChatGroq } from "@langchain/groq"
import fs from "fs/promises"

dotenv.config();


const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "qwen/qwen3.8-27b"
})

const messages = JSON.parse(await fs.readFile("./messages.json"))

const userInput = "What was my first message ?"

messages.push({
    role: "user",
    content: userInput
})

await fs.writeFile("./messages.json", JSON.stringify(messages))

const response = await model.invoke(messages)

console.log(response.content)

messages.push({
    role: "assistant",
    content: response.content
})
await fs.writeFile("./messages.json", JSON.stringify(messages))