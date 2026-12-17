import * as z from "zod"
import { StateGraph } from "@langchain/langgraph"
import createModel from "./model.js"
import { getApiKey } from "../utils/config.utils.js"


async function LLM_NODE(state) {
    const apiKey = await getApiKey()
    const model = createModel(apiKey)

    const response = await model.invoke(state.messages)

    console.log(response.content)

    return {
        messages: [ ...state.messages, response ]
    }
}

const stateFormate = z.object({
    messages: z.array(z.any())
})

const graph = new StateGraph(stateFormate)
    .addNode("LLM", LLM_NODE)
    .addEdge("__start__", "LLM")
    .addEdge("LLM", "__end__")
    .compile()

export default graph