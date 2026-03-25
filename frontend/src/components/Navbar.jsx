import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className='flex justify-between items-center px-20 bg-blue-400 py-3 text-white font-bold'>
      <h1 className='text-2xl font-bold text-white'>E-Com</h1>
      <nav className='flex gap-5 text-lg '>
        <Link className='hover:text-blue-700' to="/" >Home</Link>
        <Link className='hover:text-blue-700' to="/cart" >Cart</Link>
      </nav>
      <button  className='bg-blue-700 px-3 py-2 text-sm rounded-md'><Link to="/login" >Login</Link></button>
    </header>
  )
}

export default Navbar
