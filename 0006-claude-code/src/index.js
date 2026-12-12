#!/usr/bin/env node
import fs from "fs/promises"
import { homedir } from 'node:os';
import path from 'node:path';
import readline from "readline/promises"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const homeDir = homedir()
const configDir = path.join(homeDir, "quickbot");
const configFile = path.join(configDir, "config.json");

// is config directory exists
try {
    await fs.access(configDir)
} catch (err) {
    await fs.mkdir(configDir);
}

try {
    await fs.access(configFile)
} catch (err) {
    await fs.writeFile(configFile, JSON.stringify({}));
}

const config = JSON.parse(await fs.readFile(configFile, "utf-8"));

if (!config.apiKey) {
    const apiKey = await rl.question("Enter your API key: ");
    config.apiKey = apiKey;
    await fs.writeFile(configFile, JSON.stringify(config, null, 2));
}


console.log("Hello, world!");