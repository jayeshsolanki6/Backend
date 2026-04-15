const http = require("http")
const fs = require("fs")
const PORT = 8080

const myServer = http.createServer((req, res)=>{
    if(req.url != "/favicon.ico"){
        const log = `URL : ${req.url}\nTime : ${Date.now()}\n\n`;
        fs.appendFile('log.txt', log, (err)=>{
            if(err){
                console.error("Error writing to log file", err);
                res.statusCode = 500;
                res.end("Internal Server Error")
                return;
            }
            res.end("Data Logged");
        })
    }
})

myServer.listen(PORT, ()=>{
    console.log(`Server connected🐇 on ${PORT}.`)
})