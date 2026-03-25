import React, { useEffect, useState } from 'react'
import API from '../api/Axios'
import ProductCard from '../components/ProductCard'

const Home = () => {

    const [products, setProducts] = useState([])

    const fetchAllProduct = async()=>{
        const res = await API.get("/api/product/all-product")
        // console.log(res.data.products);
        setProducts(res.data.products)
        
    }

    useEffect(()=>{
        fetchAllProduct()
    },[])

    
  return (
   <>
    <div className='flex justify-center items-center h-96 bg-gray-200'>
      <div className='w-[50%]'>
        <h1 className='text-5xl font-bold mb-4'>Best Selling Products</h1>
        <p className='text-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum earum modi tempora illo, temporibus est.</p>
        <button className='bg-blue-700 px-4 py-2 text-lg rounded-md text-white mt-4'>Shop</button>
      </div>
      <div>
        <img src="https://png.pngtree.com/png-vector/20240611/ourmid/pngtree-mock-up-cosmetic-products-for-skin-and-hair-care-with-plant-png-image_12702096.png" alt="" />
      </div>
    </div>

        <h2 className='text-center text-3xl font-bold p-6'>Best Products</h2>
    <div className='flex mx-16 gap-6 my-10'>
        {
            products.map((product)=>{
                return <ProductCard product={product} />
            })
        }
    </div>

   </>
  )
}

export default Home
