import { ChatGroq } from "@langchain/groq"
import dotenv from "dotenv"

dotenv.config()

const model = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b"
})

const stream = await model.stream("write an essay on INDIA.")


for await (const token of stream) {
    process.stdout.write(token.content)
}