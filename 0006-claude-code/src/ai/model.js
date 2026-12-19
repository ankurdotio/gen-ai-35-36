import { ChatOpenAI } from "@langchain/openai"
import { readFileTool } from "./tool.js"


function createModel(apiKey) {
    const model = new ChatOpenAI({
        apiKey: apiKey,
        model: "command-a-plus-05-2026",
        configuration: {
            baseURL: "https://api.cohere.ai/compatibility/v1"
        }
    })
    return model.bindTools([ readFileTool ])
}

export default createModel