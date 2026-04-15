import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const filePath = path.join(__dirname, "../data/tasks.json")

export const writeData = (data)=>{
    ensureFileExist()
    const tasks = readData()
    tasks.push(data)
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2), 'utf-8')
}

export const readData = ()=>{
    ensureFileExist()
    const data = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(data)
}


const ensureFileExist = ()=>{
    if(!fs.existsSync(filePath)){
        fs.mkdirSync(path.dirname(filePath), {recursive: true})
        fs.writeFileSync(filePath, "[]", 'utf-8')
    }
    if(!fs.readFileSync(filePath, 'utf-8')){
        fs.writeFileSync(filePath, "[]", 'utf-8')
    }
}