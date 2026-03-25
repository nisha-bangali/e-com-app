import React from 'react'
import API from '../api/Axios'

const ProductCard = ({product}) => {

  const user = JSON.parse(localStorage.getItem("user"))
 
  
  const addToCart = async (id)=>{
    try {
      const res = await API.post(`/api/product/cart/${id}`, {userId: user._id} )
      if(!user){
        alert("Please login...")
      }else{
        alert("Product Added Successfully")
      }
    } catch (error) {
      console.log(error)
    }
  }
    
  return (
    <div className='w-[200px] border-2 border-gray-400 p-5 rounded-md' key={product._id}>
        <h3 className='text-xl text-blue-700'>{product.title}</h3>
        <h4>Catagory: {product.catagory}</h4>
        <p>{product.description}</p>
        <p>Price: {product.price}</p>
        <button onClick={()=>addToCart(product._id)}
        className='w-full bg-blue-700 text-white py-2 mt-2 rounded-md cursor-pointer'>Add To Cart</button>
      
    </div>
  )
}

export default ProductCard
