import * as z from "zod"
import { HumanMessage, AIMessage } from "langchain"
import { StateGraph } from "@langchain/langgraph"



const stateSchema = z.object({
    messages: z.array(z.any())
})

async function llmNode(state) {
    console.log(state)

    state = {
        messages: [
            ...state.messages,
            new AIMessage("Hello back!")
        ]
    }

    return state
}

const graph = new StateGraph(stateSchema)
    .addNode("LLM", llmNode)
    .addEdge("__start__", "LLM")
    .addEdge("LLM", "__end__")
    .compile()



const result = await graph.invoke({
    messages: [
        new HumanMessage("Hello")
    ]
})

console.log(result)