const express = require("express")
const { addProduct, fetchAllProduct, addToCart, getCarts } = require("../controllers/productController")
const productRouter = express.Router()

productRouter.post("/new-product", addProduct)
productRouter.get("/all-product", fetchAllProduct)
productRouter.post("/cart/:productId", addToCart)
productRouter.post("/all-carts", getCarts)



module.exports = productRouter