console.log("hello world");

// const maths = require("./math")
const {AddFun, sub} = require("./math")

// console.log(maths.AddFun(4,2));
// console.log(maths.sub(4,2));
console.log(AddFun(4,2));
console.log(sub(4,2));

// console.log(window); ---> works in browsers only
// console.log(alert); ---> works in browsers only

// all browser functionality are not there in node-js
// it is a runtime invironment for js

//node js project initialization ---> npm init

// project.json ---> project information