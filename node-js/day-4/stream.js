const {Readable, Writable} = require("stream")

const readableStream = new Readable({
    // read(){} // can be written as this also
    read : ()=>{},
    highWaterMark : 4   
})
const writeableStram = new Writable({
    write : (streamData)=>{
        console.log("writing..", streamData)
    }
})

readableStream.on("data", (chunk)=>{
    console.log("Data is...", chunk.toString());
    writeableStram.write(chunk)
})

console.log(readableStream.push("jello"));
// console.log(readableStream.read().toString())