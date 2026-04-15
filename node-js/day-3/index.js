const EventEmitter = require("events")
const fs = require("fs")
const userEmitter = new EventEmitter()

const log = {
    login : 0,
    logout : 0,
    purchase : 0,
    profile_picture : 0
}

const LogFile = "EventLog.json"
if(fs.existsSync(LogFile)){
    const data = fs.readFileSync(LogFile, "utf-8")
    Object.assign(log, JSON.parse(data));
}

const saveCount = ()=>{
    fs.writeFileSync(LogFile, JSON.stringify(log, null, 2));
}

userEmitter.on("LOGIN", (username)=>{
    console.log(`User ${username} logged in`);
    log.login++;
    saveCount()
})
userEmitter.on("LOGOUT", (username)=>{
    console.log(`User ${username} logged out`);
    log.logout++;
    saveCount()
})
userEmitter.on("PURCHASE", (username, item)=>{
    console.log(`User ${username} purchased ${item}`);
    log.purchase++;
    saveCount()
})
userEmitter.on("PROFILE_UPDATE", (username, field)=>{
    console.log(`User ${username} updated profile field: ${field}`);
    log.profile_picture++;
    saveCount()
})
userEmitter.on("SUMMARY", ()=>{
    console.log(log);
})

userEmitter.emit("LOGIN", "Jayesh")
userEmitter.emit("LOGOUT", "Jayesh")
userEmitter.emit("PURCHASE", "Jayesh", "Laptop")
userEmitter.emit("PROFILE_UPDATE", "Jayesh", "email")
userEmitter.emit("SUMMARY")