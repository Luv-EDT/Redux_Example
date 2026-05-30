import React from 'react'
import { createSlice } from '@reduxjs/toolkit'
import { createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'

export const STATUS = {
    SUCCESS:"Success",
    LOADING:"Loading",
    ERROR: "Error"
}
// This is how the constants are names, keys in CAPITAL, and the constant name in CAPITAL as well. 

// This is just a syntactical sugar of writing the thunk function.  
export let fetchProductsData = createAsyncThunk('products2', async(url)=>{
    let items = await axios.get(url)
    return items.data
})

// the first argument of the RTK thunk function can be anything, its just to recognize what is what. 
// More specifically, The first argument of createAsyncThunk() is a string that represents the action type prefix for the thunk action creator. This prefix is used to generate the pending, fulfilled, and rejected action types automatically by createAsyncThunk(). In your example, the prefix is 'products2'. This means that the following action types are generated:

// Pending action type: 'products2/pending'
// Fulfilled action type: 'products2/fulfilled'
// Rejected action type: 'products2/rejected'

// These action types are used internally by Redux Toolkit to handle the asynchronous flow of the thunk action creator, such as indicating when the data fetching operation is pending, fulfilled, or rejected.


// this thunk function's second argumnet runs an async task and return a promise. 
// the process has three possible lifecyles: rejected, pending and  fulfilled, on the basis of which we can change the state in each of these life cycles. 

let productSlice = createSlice({
    name:'products', //this name can be anything (Just like the 'type' parameter in thunk function RTK)
    initialState:{
        data:[],
        status: STATUS.SUCCESS
    },
    reducers:{
        // setData(state, action){
        //     state.data = action.payload 
        //     return state
        // }
        // ,
        // setStatus(state, action){
        //     state.status = action.payload
        // } 
        // this was only required for the old thunk menthod
    }
    ,
    extraReducers:(builder)=>{
        builder.addCase(fetchProductsData.pending, (state)=>{
            state.status = STATUS.LOADING
        }).addCase(fetchProductsData.fulfilled, (state, action)=>{
            state.status = STATUS.SUCCESS 
            state.data = action.payload

            //Paylaod is the return value of the promise returned from the async task inside teh thunk function

            // Iss mai action.payload is slightly different from jo normal reducers mai hota hai. The action is the async task/function, that is returned by fetchproductsData thunk function. And when in our code we try to run this async task this task, this is run in the middleware. The output of this task is a promise, with either a resolved value or a rejected value. this value is the payload. 
            // in normal reducers, we pass the action name as defined in the reducer and, the argument of the action is what is called the payload. 

        }).addCase(fetchProductsData.rejected, (state)=>{
            state.status = STATUS.ERROR
        })
    }

})

// export let {setData, setStatus} = productSlice.actions

// Thunk function: the following is an old method, new RTK method is mentioned above

// The dispatch keyword used here, is a pre-given argument, of this Thunk function. 
// export function fetchProductsData(url){
//     return async function fetching(dispatch){
//            dispatch(setStatus(STATUS.LOADING))
//                 try
//                 {
//                     let items = await axios.get(url)
//                     dispatch(setData(items.data))
//                     dispatch(setStatus(STATUS.SUCCESS))
//                 }
//                 catch(e){
//                     dispatch(setStatus(STATUS.ERROR))
//                 }
//             }
//     } 


export default productSlice.reducer

// Reducers are functions, returning the updated states
// Actions are objects 