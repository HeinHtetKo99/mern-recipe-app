import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import axios from '../helpers/axios.js';

export default function Register() {
  let [name, setName] = useState('');
  let [email, setEmail] = useState('');
  let [password, setPassword] = useState('');
  let [errors, setErrors] = useState(null);
  let navigate = useNavigate();
  let registerHandler = async (e) => {
    try {
      e.preventDefault();
      setErrors(null);
      let data = {
        name,
        email,
        password
      }
      let res = await axios.post('api/users/register', data,{withCredentials: true})
      if (res.status === 201) {
        navigate('/');
      }
    } catch (error) {
      setErrors(error.response.data.errors || null);
    }
  }
  return (
    <div className='mx-auto max-w-md space-y-4'>
      <h1 className='text-2xl font-bold text-blue-300'>Register</h1>
      <div className='space-y-4 rounded-md bg-gray-500 p-4'>
        <form className='space-y-4' onSubmit={registerHandler}>
          <div className='space-y-2'>
            <p className='text-sm text-gray-300'>Name</p>
            <input
              type='text'
              value={name}
              onChange={(e) => setName(e.target.value)}
              name='name'
              placeholder='Your name'
              className='w-full rounded-md bg-gray-200 px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />
            {errors && errors.name && (
              <p className='text-red-500 text-sm'>{errors.name.msg}</p>
            )}
          </div>
          <div className='space-y-2'>
            <p className='text-sm text-gray-300'>Email</p>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              name='email'
              placeholder='you@example.com'
              className='w-full rounded-md bg-gray-200 px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />
            {errors && errors.email && (
              <p className='text-red-500 text-sm'>{errors.email.msg}</p>
            )}
          </div>
          <div className='space-y-2'>
            <p className='text-sm text-gray-300'>Password</p>
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              name='password'
              placeholder='At least 8 characters'
              className='w-full rounded-md bg-gray-200 px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400'
            />
            {errors && errors.password && (
              <p className='text-red-500 text-sm'>{errors.password.msg}</p>
            )}
          </div>
          <button
            type='submit'
            className='w-full rounded-md bg-blue-500 px-4 py-2 font-medium text-white transition-colors duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer'
          >
            Register
          </button>
        </form>
        <p className='text-center text-sm text-gray-300'>
          Already have an account?{' '}
          <Link to='/login' className='text-blue-300 hover:text-blue-400 underline'>
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
