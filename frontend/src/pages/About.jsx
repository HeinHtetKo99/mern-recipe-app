import React from 'react'
import AuthContext from '../contexts/AuthContext';
import { useContext } from 'react';

export default function About() {
  let {user} = useContext(AuthContext);
  return (
    <div className='text-3xl font-bold underline bg-red-500'>About</div>
  ) 
}
