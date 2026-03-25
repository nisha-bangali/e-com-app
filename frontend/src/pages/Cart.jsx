import React from 'react'
import API from '../api/Axios'
import { useEffect } from 'react'
import { useState } from 'react'


const Cart = () => {

    const [cartItem, setCartItem] = useState([])
    const user = JSON.parse(localStorage.getItem("user"))

    const getCart = async () => {
        try {
            const res = await API.post("/api/product/all-carts", { userId: user._id })
            setCartItem(res.data.user[0].cart)
        } catch (error) {
            console.log(error)
        }

    }

    useEffect(() => {
        getCart()
    }, [])

    return (
        <div>
            <h1 className='text-center text-2xl font-bold mt-4'>Cart Page</h1>
            <div className='flex justify-center flex-wrap gap-5 my-10'>
               {
                cartItem.map((cart)=>{
                    return(
                         <div className='w-[40%] border-2 border-gray-400 rounded-lg p-10 flex justify-between items-center'>
                    <div>
                        <h2 className='text-xl font-bold '>{cart.title}</h2>
                        <p>Price: ₹ {cart.price}</p>
                    </div>
                    <button className='bg-blue-700 py-2 px-3 text-white rounded-lg'>Remove from Cart</button>
                </div>
               
                    )
                })
               }
            </div>
        </div>
    )
}

export default Cart
