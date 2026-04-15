// const { log } = require('console'); 
const fs = require('fs');
const os = require('os')
console.log(os.cpus().length);

// *write

// fs.writeFileSync("./text.txt", "hey, this is sync writing")
// fs.writeFile("./text.txt", "hey, this is async writing", (err) => {
//     console.log(err)
// })


//* read

// const res = fs.readFileSync("./text.txt", "utf8")
// console.log(res);

// fs.readFile("./text.txt", "utf8", (error, response)=>{
//     if(error){
//         console.log(error);
//     }
//     else{
//         console.log(response);
//     }
// })


// *update / append

// fs.appendFileSync("./text.txt", new Date().toDateString())

// fs.appendFile("./log.txt", `Data is ${new Date().toDateString()}\n`, (err, res)=>{
//     if(err) console.log(err);
//     else console.log(res);   
// })


// *delete
// fs.unlink("./new.txt", (err) => {
//     if(err) console.log("no such file");
//     else console.log("file deleted");
    
// })
// fs.unlinkSync("./new.txt")

// *copy
// fs.cp("./log.txt", "./new.txt", (err) => console.log(err));
// fs.cpSync("log.txt", "new.txt")


// *make directory
// fs.mkdir("files/new/test.js", {recursive: true}, (err, res)=>{
//     if(err) console.log("err");
//     else{console.log(res);
//     }
// })
// fs.mkdirSync("./file/demo.txt", {recursive: true})


// fs.statSync("log.txt", (err, path)=>{
//     // console.log(path);
//     console.log("done");
    
//     // console.log(err);
    
// })