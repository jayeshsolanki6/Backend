const http = require("http")
const fs = require("fs")

const {Transform, pipeline} = require("stream")

const server = http.createServer((req, res)=>{
    // 1. Downloading file in a bad way
    // const file = fs.readFileSync("./sample.txt")
    // res.end(file)

    // 2. Downloading file in a good way (stream)
    // const readableStream = fs.createReadStream("sample.txt")
    // readableStream.pipe(res)


    //******

    // 1. Copying file in a bad way
    // const file = fs.readFileSync("./sample.txt")
    // fs.writeFileSync("output.txt", file)
    // res.end()

    // 2. Copying file in a good way (stream)
    // const readStream = fs.createReadStream("sample.txt")
    // const writeSteam = fs.createWriteStream("output.txt")

    // readStream.on("data", (chunk)=>{
    //     // console.log("Chunk: ", chunk);
    //     writeSteam.write(chunk)
    // })
    // res.end()

    // one more way
    // readStream.pipe(writeSteam)
    // res.end("Task Done")

    //********

    // 3. String processing (transformation of string)
    // uppercase() and ipsum --> jayesh
    

    // bad approach
    // const readStream = fs.createReadStream("sample.txt")
    // const writeSteam = fs.createWriteStream("output.txt")
    // readStream.on("data", (chunk)=>{
    //     // const newChunk = chunk.toString().toUpperCase().replaceAll("IPSUM", "Jayesh")
    //     const newChunk = chunk.toString().toUpperCase().replaceAll(/ipsum/gi, "Jayesh") //using regex
    //     writeSteam.write(newChunk)
    // })
    // res.end() 

    //good approach
    // const readStream = fs.createReadStream("sample.txt")
    // const writeSteam = fs.createWriteStream("output.txt")
    // const transformStream = new Transform({
    //     transform(chunk, encoding, callback){
    //         const modifiedChunk = chunk.toString().toUpperCase().replaceAll(/ipsum/gi, "Jayesh")
    //         callback(null, modifiedChunk)
    //     }
    // })
    // // readStream.pipe(transformStream).pipe(writeSteam)
    // pipeline(readStream, transformStream, writeSteam, (err)=>{
    //     if(err){
    //         console.log("Erroe Occured", err)
    //     }else{
    //         console.log("done")
    //     }
    // })
    // res.end("Done")
    

})
 
server.listen(8080, ()=>{
    console.log("Server Started");
})

// stream --> writeable and writeable

// req : readable stream
// res : writeable stream

// readable <-- pipe --> writeable

// transform is both readable and writeable stream