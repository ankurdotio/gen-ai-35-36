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

async function secondNode(state) {
    return state
}


const graph = new StateGraph(stateSchema)
    .addNode("LLM", llmNode)
    .addNode("Second", secondNode)
    .addEdge("__start__", "LLM")
    .addEdge("LLM", "Second")
    .addEdge("Second", "LLM")
    .compile()



const result = await graph.invoke({
    messages: [
        new HumanMessage("Hello")
    ]
}, {
    recursionLimit: 100
})

console.log(result)