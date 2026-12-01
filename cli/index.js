/**
 * npm i readline
 */
import dotenv from 'dotenv';
import { ChatGroq } from "@langchain/groq"
import readline from "readline/promises"

dotenv.config();


const model = new ChatGroq({
    model: "qwen/qwen3.8-27b",
    apiKey: process.env.GROQ_API_KEY,
})

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const messages = []

while (true) {

    const userInput = await rl.question("Please enter your message: ")

    if (userInput == "/bye") {
        break;
    }

    messages.push({ role: "user", content: userInput })

    const response = await model.invoke(messages)

    messages.push({ role: "assistant", content: response.content })

    console.log(response.content)
}

rl.close()