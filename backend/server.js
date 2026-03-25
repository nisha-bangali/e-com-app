const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("./config")
const userRouter = require("./routes/userRoute")
const productRouter = require("./routes/productRoute")
const cors = require("cors")

dotenv.config()
const app = express()
connectDB()

const port = process.env.port || 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get("/", (req,res)=>{
    res.send("Server is running...")
})

app.use("/api/user", userRouter)
app.use("/api/product", productRouter)


app.listen(port, ()=>{
    console.log("Server is running on port 3000")
})