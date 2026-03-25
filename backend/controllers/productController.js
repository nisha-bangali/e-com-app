const Product = require("../models/productModel")
const User = require("../models/userModel")

const fetchAllProduct = async (req, res) => {
    try {
        const products = await Product.find()
        res.json({ products })
    } catch (error) {
        res.json({ message: error })
    }
}

const addProduct = async (req, res) => {
    const { title, description, price, catagory } = req.body
    try {
        const newProduct = await Product.create({
            title,
            description,
            price,
            catagory
        })

        res.json({ message: "New Product Added", product: newProduct })

    } catch (error) {
        res.json({ message: error })
    }
}


const addToCart = async (req, res) => {
    const { productId } = req.params

    const { userId } = req.body
    try {
        if (!productId) {
            return res.json({ message: "Product Id is require" })
        }

        const user = await User.findOne({ _id: userId })
        if (!user) {
            res.json({ message: "user id not found" })
        }

        user.cart.push(productId)
        await user.save()

        res.json({ message: "Product Added in Cart" })


    } catch (error) {
        res.json({ message: error })
    }
}

const getCarts = async (req, res) => {
    const { userId } = req.body
    try {
        const user = await User.find({ _id: userId }).populate("cart", "title price")
        res.json({ user })

    } catch (error) {
        res.json({ message: error })
    }
}


module.exports = {
    fetchAllProduct,
    addProduct,
    addToCart,
    getCarts
}