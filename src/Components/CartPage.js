import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { add, remove } from './Store/CartSlice'



function CartPage() {
  let call = useDispatch()
  const cartItems = useSelector((s) => s.cart)
  // 's' denote sthe store wrapped over the component, or family of components. 
  console.log(cartItems);
  function removeFromCart(item) {
    call(remove(item))
  }

  return (

    <div className='productsGrid relative top-20'>
      {
        cartItems.map((i) => (
          <div key={i.id} className='flex flex-col justify-end items-center m-10 '>
            <div className='flex justify-center'><img className='w-[80%] m-3  hover:scale-110 duration-300' src={i.image} /></div>
            <div className='font-bold my-1'>{i.title}</div>
            <div>Category: {i.category}</div>
            <div>$ {i.price}</div>
            {<button onClick={() => removeFromCart(i)} className='p-2 my-1 border-[2px] border-gray-500 hover:bg-gray-300'>Remove from Cart</button>}
          </div>
        ))
      }
    </div>
  )
}

export default CartPage