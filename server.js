import express from "express"
import "dotenv/config"
import userRouter from "./routes/user.route.mjs"

const app = express()
const port = process.env.PORT

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/user", userRouter)

app.listen(port, () => {
    console.log(`Server is running at port: ${port}`)
})