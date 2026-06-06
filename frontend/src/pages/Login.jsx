import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../contexts/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState, setCurrentState] = useState('Login');
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext)

  const [name,setName] = useState('')
  const [password,setPassword] = useState('')
  const [email,setEmail] = useState('')

  const onSubmitHandler = async(event) =>{
    event.preventDefault();
    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', {name,email,password})
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        }else{
          toast.error(response.data.message)
        }
      }else{
        const response = await axios.post(backendUrl + '/api/user/login',{email,password})
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        }else{
          toast.error(response.data.message)
        }
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if (token) {
      navigate('/')
    }
  },[token])

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'>
      <form 
        onSubmit={onSubmitHandler} 
        className='flex flex-col items-center w-[90%] sm:max-w-md m-auto gap-5 p-8 rounded-2xl backdrop-blur-lg bg-white/20 shadow-2xl border border-white/30'
      >
        <div className='inline-flex flex-col items-center gap-2 mb-4'>
          <p className='text-3xl font-extrabold text-white drop-shadow-lg'>{currentState}</p>
          <hr className='border-none h-[2px] w-12 bg-white/80' />
        </div>
        {currentState === 'Login' 
          ? '' 
          : <input 
              onChange={(e)=>setName(e.target.value)} 
              value={name} 
              type="text" 
              placeholder='Name' 
              required   
              className='w-full px-4 py-2 rounded-lg bg-white/80 text-gray-800 border border-gray-200 focus:ring-2 focus:ring-pink-400 outline-none'
            />
        }
        <input 
          onChange={(e)=>setEmail(e.target.value)} 
          value={email} 
          type="email" 
          placeholder='Email' 
          required   
          className='w-full px-4 py-2 rounded-lg bg-white/80 text-gray-800 border border-gray-200 focus:ring-2 focus:ring-purple-400 outline-none'
        />
        <input 
          onChange={(e)=>setPassword(e.target.value)} 
          value={password} 
          type="password" 
          placeholder='Password' 
          required   
          className='w-full px-4 py-2 rounded-lg bg-white/80 text-gray-800 border border-gray-200 focus:ring-2 focus:ring-indigo-400 outline-none'
        />
        <div className='w-full flex justify-between text-sm text-white/90 mt-[-6px]'>
          <p className='cursor-pointer hover:underline'>Forgot your password?</p>
          {
            currentState === 'Login' 
            ? <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer hover:underline'>Create account</p>
            : <p onClick={()=>setCurrentState('Login')} className='cursor-pointer hover:underline'>Login Here</p>
          }
        </div>
        <button 
          className='w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold px-6 py-3 mt-4 rounded-lg shadow-md hover:scale-105 transition-transform duration-300'
        >
          {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
        <p className='text-xs text-white/80 mt-4'>© {new Date().getFullYear()} All rights reserved.</p>
      </form>
    </div>
  )
}

export default Login
