require("dotenv").config()

const express = require("express")
const connectDB = require("./db")

const app = express()

app.use(express.json())
app.use(express.static("public"))

connectDB()

const postsRouter = require("./routes/posts")
app.use("/api/posts", postsRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
 console.log(`Server running on port ${PORT}`)
})