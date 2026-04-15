const path = require("path")

console.log(__filename);
console.log(__dirname);

// path join
const filepath = path.join("folder", "students", "data.txt")

console.log(filepath);

// important methods
const parsedDataPath = path.parse(filepath)
const resolvePath = path.resolve(filepath)
const extname = path.extname(filepath)
const basename = path.extname(filepath)
const dirname = path.dirname(filepath)

console.log({
    parsedDataPath,
    resolvePath,
    extname,
    basename,
    dirname
})