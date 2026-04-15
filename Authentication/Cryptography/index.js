import express from 'express'
import crypto from 'crypto'
import fs from 'fs'


const app = express()

app.use(express.json())

const generateKeys = ()=>{
    const {publicKey, privateKey} = crypto.generateKeyPairSync("rsa", {
        modulusLength : 2048,
        publicKeyEncoding : {
            type : "pkcs1",
            format : "pem"
        },
        privateKeyEncoding : {
            type : "pkcs1",
            format : "pem"
        }
    })

    // fs.appendFileSync("publicKeys.pem", publicKey)
    // fs.appendFileSync("privateKeys.pem", privateKey)
    return {publicKey, privateKey}
}

const keys = generateKeys() 
const publicKey = keys.publicKey
const privateKey = keys.privateKey

const encrypt = (publicKey, message)=>{
    const encryptedData = crypto.publicEncrypt(publicKey, Buffer.from(message))
    return encryptedData.toString('base64')
}

const decrypt = (privateKey, encryptedData)=>{
    const decryptedData = crypto.privateDecrypt(privateKey, Buffer.from(encryptedData, 'base64'))
    return decryptedData.toString('utf8')
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/encrypt', (req, res)=>{
    const {message} = req.body
    const encryptedData = encrypt(publicKey, message)
    res.send({
        encryptedData
    })
})

app.post('/decrypt', (req, res)=>{
    const {encryptedData} = req.body
    const decryptedData = decrypt(privateKey, encryptedData)
    res.send({
        decryptedData
    })
})

app.listen(3000, () => {
  console.log('Server is running on port 3000')
})