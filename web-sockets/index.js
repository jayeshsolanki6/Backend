import http from 'http'
import { WebSocketServer } from 'ws';
// import express from 'express'

const server = http.createServer((req, res)=>{
  res.end("hello....")
})

server.listen(8080, ()=>{
  console.log("server started on port 8080......");
})

// const wss = new WebSocketServer({port : 3030})
const wss = new WebSocketServer({server })

wss.on('connection', (ws)=>{

  ws.send("COnnected successfully!!!!....")

  ws.on('error', (err)=>{
    console.log(err.message)
  })

  ws.on('message', (data, isBinary)=>{
    // ws.send(`DATA -- [${data}] recived...`)
    wss.clients.forEach((client)=>{
      if(client.readyState === WebSocket.OPEN){
        client.send(`DATA -- [${data}] recived...`, {binary : isBinary});
      }
    })
  })
})
