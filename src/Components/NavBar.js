import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'



function NavBar() {
  
  const items = useSelector((s) => s.cart) 
  //  items is the object that is containing the state of the slice 'Cart'
  //  in useSelector, we are using an argument 's' and returning s.cart

  return (
    <div className='flex justify-start items-center fixed bg-gray-300 w-[100%] z-10 '>
      <span className='flex justify-start items-center font-bold '>
        <Link className='m-3 hover:text-gray-500' to="/">Home</Link>
        <Link className='m-3 hover:text-gray-500' to="/Cartpage"> Cart</Link>
        <Link className='m-3 hover:text-gray-500' to="/FeatureTestPage"> Feature</Link>
      </span>

      <span className='flex justify-center font-bold text-lg items-center w-[100%]'>FreshMan's Lab Store</span>

      <span className='flex flex-row justify-end items-center m-3 w-auto'>
        <span className='m-3 font-bold '  >Cart Count: </span>
        <span className='m-3 font-bold '>{items.length}</span>
      </span>

    </div>
  )
}
export default NavBar