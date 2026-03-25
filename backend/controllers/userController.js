const User = require("../models/userModel")
const bcrypt = require("bcryptjs")

const registerUser = async (req,res)=>{
    const { name, email, password} = req.body
    try {
        if(!name || !email || !password){
            return res.json({message: "All fields are require", status: false})
        }
        const isExist = await User.findOne({email})
        if(isExist){
           return res.json({message: "User Already Exist"})
        }
        const hashPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            name,
            email,
            password: hashPassword
        })
        res.json({message: "User Registered Successfully", user: newUser})
    } catch (error) {
        res.json({message: error})
    }
}

const loginUser = async (req,res)=>{
    const {email, password} = req.body
    try {
        const user = await User.findOne({email})
        if(!user){
           return res.json({message: "User Not Found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
             return res.json({message: "Invalid Credentials"})
        }

        res.json({message: "User Logging Successfully", user})

    } catch (error) {
         res.json({message: error})
    }
}



module.exports = {
registerUser,
loginUser
}