import React from 'react'
import { configureStore } from '@reduxjs/toolkit'
import MyCartReducer from './CartSlice'
import MyProductReducer from './Product_Slice'

// configureStore is a function , which takes an object(containing a property called reducer) as an argument. 
let store = configureStore(
{
    reducer:{
        cart: MyCartReducer,
        products: MyProductReducer
        // These are the key names that I will be using while using Slices.
    }
}
)

export default store