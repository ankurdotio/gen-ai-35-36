import fs from "fs/promises"
import { CONFIG_DIR_PATH, CONFIG_FILE_PATH } from "./constant.utils.js"
import axios from "axios"
import rl from "./rl.utils.js"

export async function ensureConfigFile() {

    try {
        await fs.access(CONFIG_DIR_PATH)
    } catch (err) {
        await fs.mkdir(CONFIG_DIR_PATH, { recursive: true })
    }

    try {
        await fs.access(CONFIG_FILE_PATH)
    } catch (err) {
        await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify({}))
    }

}

export async function readConfigFile() {
    const data = await fs.readFile(CONFIG_FILE_PATH, "utf-8")
    return JSON.parse(data)
}

async function checkApiKey(apiKey) {
    try {
        const response = await axios.get("https://api.cohere.com/v1/models", {
            headers: {
                "Authorization": `Bearer ${apiKey}`
            }
        })
        return true

    } catch (err) {
        if (err.statusCode == 401) {
            return false
        }
    }
}

export async function getApiKey() {

    const config = await readConfigFile()

    while (!config.apiKey || !(await checkApiKey(config.apiKey))) {
        const apiKey = await rl.question("Enter your API key: ")
        config.apiKey = apiKey
        await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify(config))
    }

    return config.apiKey
}