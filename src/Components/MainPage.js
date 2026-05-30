import { useDispatch } from 'react-redux'
import { add, remove } from './Store/CartSlice'
import myuseAPI from './useApi_CustomHook'


function MainPage() {

    const call = useDispatch()

    //using cutom hook
    let [status, products, itemIds2] = myuseAPI('https://fakestoreapi.com/products')
    function addToCart(item) {
        call(add(item))
        // call takes in only argument = action(payload)
    }
    function removeFromCart(item){
        call(remove(item))
    }

    if(status ==="Error")return (<div className=' relative top-40 text-lg'>ERROR</div>)

    return (    
                status === "Loading" ? <div className=' relative top-40 text-lg'>LOADING...</div>: 
                    (<div className='productsGrid relative top-20' >{products.map((i) =>
                        (
                            // console.log(products);
                            <div key={i.id} className='flex flex-col justify-end items-center m-10'>
                                <div className='flex justify-center'><img className='w-[80%] m-3  hover:scale-110 duration-300' src={i.image} /></div>
                                <div className='font-bold my-1'>{i.title}</div>
                                <div>Category: {i.category}</div>
                                <div>$ {i.price}</div>
                                
                                {itemIds2.includes(i.id) ? <button onClick={() => removeFromCart(i)} className='p-2 my-1 border-[2px] border-gray-500 hover:bg-gray-300'>Remove from Cart</button> : <button onClick={() => addToCart(i)} className='p-2 my-1 border-[2px] border-gray-500 hover:bg-gray-300'>Add to Cart</button>}
                            </div>

                        ))
                        }
                        </div>)
                
    )
}

export default MainPage