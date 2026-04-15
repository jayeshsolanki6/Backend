const EventEmitter = require("events")

const emitter = new EventEmitter()

// on(eventName, Listner) ---> create event

emitter.on("GREET", (username, id)=>{
    console.log(`Hello ${username}, your id is ${id}`)
})

// good practic
emitter.on("GREET2", (args)=>{
    console.log(`Hello ${args.username}, your id is ${args.id}`)
})

// emit(eventName, [args]) ---> execute event

emitter.emit("GREET", "Jayesh", "45")

emitter.emit("GREET2", {
    username: "Jayesh",
    id: "18"
})
  