import React from 'react'
import { createSlice } from '@reduxjs/toolkit'
 
// CreateSlice function returns an object which have properties/keys like actions, reducer etc
let CartSlice = createSlice({
    name: "Cart",
    initialState: [],
    reducers: {
        // These are just the syntax
        add(s, a){
         s.push(a.payload)
        //  or I can write:
            //s.push(a.payload)
            // return s
        },
        remove(state, action){
           return state.filter((i)=>{
                return (i.id !== action.payload.id)
            })
        }

        // we need to always return a new state, inside the reducer action, to have the state changed. In the case of reducer, as .filter(), as it creates a new array, we need to return it, otherwise value of the state will be undefined.  But for the add action example , it is not compulsary, as the state array is getting mutated. And immer in the backhood returns the mutated store for us it for us.  Either mutate and do nothing, or return a new instance of the state. 
    }
})

export const {add, remove} = CartSlice.actions
// .actions is the object sent to the reducers, where all these fuctionalities will be implemented as the the reducer is designed.
export default CartSlice.reducer
// .reduce is the main thing that I have to export from my slice. Its another property created internally inside my slice.