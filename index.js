import express, { urlencoded } from "express"
import cors from "cors"
import dotenv from "dotenv"
import bodyParser from "body-parser"
import RippleRoutes from "./Routes/rippleRoutes.js"
import s3Routes from "./Routes/s3Routes.js"

dotenv.config()

const server = express()

server.use(cors())
server.use(bodyParser.json())
server.use(express.json())


server.use("/api/ripple", RippleRoutes)
server.use("/api/s3", s3Routes)

const PORT = process.env.PORT || 5000
server.listen(PORT, ()=>{
    console.log(`🚀 Server running on port ${PORT}`)
})