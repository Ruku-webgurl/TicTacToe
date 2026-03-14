import dotenv from 'dotenv'
import express from 'express'
import userRoutes from './routes/userRoutes.js'
import gameRoutes from './routes/gameRoutes.js'
import { connectDB } from './config/db.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'

dotenv.config()

connectDB()

const app = express()
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5176", "http://localhost:5174", "http://localhost:5175", "http://localhost:5175"],
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/user", userRoutes)
app.use("/api/play", gameRoutes)

app.listen(2000, () =>
    console.log("Server running on port 2000")
)
