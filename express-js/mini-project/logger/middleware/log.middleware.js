import fs from 'fs'
import path from 'path'
import {fileURLToPath} from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const logMiddleware = (req, res, next)=>{
    const log = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`
    const logFile = path.join(__dirname, "../logs/request.log")
    fs.appendFileSync(logFile, log)

    next()
}

export default logMiddleware