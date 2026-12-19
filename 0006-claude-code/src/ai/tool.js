import { tool } from "langchain"
import * as z from "zod"
import fs from "node:fs/promises"



export const readFileTool = tool(
    async ({ filePath }) => {
        const content = await fs.readFile(filePath, "utf-8")
        return content
    },
    {
        name: "read_file",
        description: "Reads the content of a file given its file path",
        schema: z.object({
            filePath: z.string().describe("The path to the file to read")
        })
    }
)