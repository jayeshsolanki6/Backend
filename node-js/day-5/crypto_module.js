const crypto = require('crypto');

// 1. randomBytes
const randomvalues = crypto.randomBytes(8)
console.log(randomvalues.toString("hex"));

// 2. createHash
const hashValue = crypto.createHash('sha256').update("Jayesh").digest('hex');
console.log(hashValue);

