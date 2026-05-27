import { Link, useNavigate } from 'react-router-dom'
import axios from '../helpers/axios.js';
import { useContext, useState } from 'react';
import AuthContext from '../contexts/AuthContext.jsx';

export default function Login() {
  let [email, setEmail] = useState('');
  let [password, setPassword] = useState('');
  let [errors, setErrors] = useState(null);
  let navigate = useNavigate();
  let {dispatch} = useContext(AuthContext);
  
  let loginHandler = async (e) => {
    try {
      e.preventDefault();
      setErrors(null);
      let data = {
        email,
        password
      }
      let res = await axios.post('api/users/login', data,{withCredentials: true})
      if (res.status === 200) {
        dispatch({type: "LOGIN", payload: res.data.user});
        navigate('/');
      }
    }
    catch (error) {
      setErrors(error.response.data.errors || null);
    }
  }
  return (
    <div className='mx-auto max-w-md space-y-4'>
      <h1 className='text-2xl font-bold text-blue-300'>Login</h1>
      <div className='space-y-4 rounded-md bg-gray-500 p-4'>
        <form className='space-y-4' onSubmit={loginHandler}>
          <div className='space-y-2'>
            <p className='text-sm text-gray-300'>Email</p>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type='email'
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type='password'
              name='password'
              placeholder='Your password'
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
            Login
          </button>
        </form>
        <p className='text-center text-sm text-gray-300'>
          Don&apos;t have an account?{' '}
          <Link to='/register' className='text-blue-300 hover:text-blue-400 underline'>
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
