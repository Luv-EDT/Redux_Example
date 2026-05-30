import {useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {fetchProductsData} from './Store/Product_Slice'

export default function useAPI(url){

    const call = useDispatch()
    useEffect(() => {
        call(fetchProductsData(url));
        return () => {
            console.log("Unmounting")
          }
        //   This function inside the return of useEffect is called 'Cleanup function'.
    }, [])

    // The return statement inside the useEffect hook's effect function is used to define a cleanup function. This cleanup function is run when the component unmounts, or when the dependencies specified in the dependency array change and trigger a re-render.

// Let's clarify how the return statement works:

// A) When the component mounts: (But I dont know why mere case, mai issmai initially bhi run karra hai)

// The effect function is executed, and any side effects (such as setting up subscriptions, timers, or fetching data) are performed.
// If a cleanup function is returned from the effect function, React stores it internally.
// The component is then rendered with the side effects applied.

// B) When the component updates:

// If the dependencies specified in the dependency array change, React compares them to the previous values.
// If any dependency has changed, React runs the cleanup function returned (first this is run to clean up) from the previous effect and then re-runs the effect function to apply any new side effects.
// If a new cleanup function is returned, React stores it internally to be used in the next update.

// C) When the component unmounts:

// React runs the cleanup function returned from the most recent effect before unmounting the component.
// This cleanup function is responsible for cleaning up any resources or side effects created by the component during its lifecycle.
// In summary, the cleanup function returned from the effect function runs both when the component unmounts and when the dependencies change and trigger a re-render. This ensures that resources are properly cleaned up in both scenarios.

    const products = useSelector((s)=>s.products.data)
    const status = useSelector((s)=>s.products.status)
    const items = useSelector((s) => s.cart)
    const itemIds = items.map((i) => i.id)
    
    return([
        status, products, itemIds
    ])
    // I can return anything, an object, or an array. Here I am returning an array. I can also return in the object form as: {status, products, itemIds}
}
