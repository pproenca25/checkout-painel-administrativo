import express from "express"
import * as dotenv from "dotenv"

dotenv.config()

const server = express()

server.listen(process.env.PORT)
console.log(`Your Application is Running on PORT:${process.env.PORT}`)