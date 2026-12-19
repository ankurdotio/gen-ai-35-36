import * as z from "zod"
import { StateGraph } from "@langchain/langgraph"
import createModel from "./model.js"
import { getApiKey } from "../utils/config.utils.js"


async function LLM_NODE(state) {
    const apiKey = await getApiKey()
    const model = createModel(apiKey)

    const response = await model.invoke(state.messages)

    console.log(response)

    return {
        messages: [ ...state.messages, response ]
    }
}

async function TOOL_NODE(state) {

    const lastMessage = state.messages[ state.messages.length - 1 ]
    const tool_calls = lastMessage.tool_calls || []

    const response = await Promise.all(tool_calls.map(async (tool_call) => {
        
    }))

    return {}
}

const stateFormate = z.object({
    messages: z.array(z.any())
})

const graph = new StateGraph(stateFormate)
    .addNode("LLM", LLM_NODE)
    .addNode("TOOL", TOOL_NODE)
    .addEdge("__start__", "LLM")
    .addConditionalEdges("LLM", (state) => {
        const lastMessage = state.messages[ state.messages.length - 1 ]
        if (lastMessage.tool_calls.length > 0) {
            return "TOOL_NODE"
        }
        return "__end__"
    })
    .addEdge("LLM",)
    .compile()

export default graph