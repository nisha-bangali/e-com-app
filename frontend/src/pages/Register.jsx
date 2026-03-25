import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/Axios'

const Register = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await API.post("/api/user/register",
                { name, email, password })
           alert("User register successfully")
           navigate("/login")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='w-[40%] border-2 border-gray-200 m-auto mt-10 text-center p-10'>
            <h2 className='text-3xl text-blue-700 mb-2'>Create Account</h2>
            <p className='text-sm mb-5'>You have already account please <Link className='text-blue-600' to="/login">Login</Link></p>
            <form onSubmit={handleSubmit}>
                <div className='flex justify-center gap-3 text-lg'>
                    <label>Name:</label>
                    <input value={name} onChange={(e) => setName(e.target.value)}
                        className='h-8 border-2 border-gray-300 rounded-md outline-none' type="text" placeholder='Enter your Name' />
                </div>
                <br />
                <div className='flex justify-center gap-3  text-lg'>
                    <label>Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)}
                        className='h-8 border-2 border-gray-300 rounded-md outline-none' type="email" placeholder='Enter your Email' />
                </div>
                <br />
                <div className='flex justify-center gap-3  text-lg'>
                    <label>Password</label>
                    <input value={password} onChange={(e) => setPassword(e.target.value)}
                        className='h-8 border-2 border-gray-300 rounded-md outline-none' type="password" placeholder='Enter Your password' />
                </div>
                <br />
                <button className='bg-blue-700 text-white py-2 px-4 rounded-lg' type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register
