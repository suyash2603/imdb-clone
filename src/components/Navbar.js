import { Link } from 'react-router-dom';
import Logo from '../MovieLogo.jpg';
import React from 'react';

const Navbar = () => {
  return (
    <div className='flex border space-x-8 items-center pl-3 py-2'>
      <img className='w-[70px]' src={Logo} alt='logo'/>
      <Link to='/' className='text-blue-500 text-4xl'>Movies</Link>
      <Link to='/watchList' className='text-blue-500 text-4xl'>WatchList</Link>
    </div>
  )
}

export default Navbar
