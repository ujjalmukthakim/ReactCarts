import React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const Cart = () => {
    const{register,handleSubmit,reset}=useForm();
    const[cart,setCart]=useState([]);

    // here data comes from form

    const Additem = (data) =>{
        console.log('o')
        const Existingitem=cart.find((item)=> item.name===data.name)
        if(Existingitem){
            setCart(
                cart.map((item)=>item.name===data.name?{...item,quantity:item.quantity+1}:item)
            )
        }
        else{
            setCart(
                [...cart,{name:data.name,price:parseFloat(data.price),quantity:1},]
            );
        }
        reset()
    }
    const Increase=(name)=>{

        setCart(
            cart.map((item)=>item.name===name?{...item,quantity:item.quantity+1}:item)
        )

    }

        const Decrease=(name)=>{

        setCart(
            cart.map((item)=>item.name===name?{...item,quantity:item.quantity-1}:item).filter((item)=>item.quantity>0)
        )

    }
    const TotalPrice=cart.reduce((total,item)=>total+item.price*item.quantity,0)



    return (
        <div>
            <h2 className='px-2 py-2 mt-2 mb-5 text-center bg-yellow-50'>Cart-Item-Project</h2>
            <p className='px-2 py-2 mb-5 w-50 bg-amber-200'>Add Item</p>
           <form onSubmit={handleSubmit(Additem)}>
            <label htmlFor="name">Product Name : </label>
            <input className='bg-blue-50' type="text" id='name' {...register("name")} />
            <label className='px-3' htmlFor="price">Price : </label>
            <input className='bg-blue-50' type="number" id='price' {...register("price")}/>
            <button className='px-3 py-2 mx-3 bg-yellow-50 rounded-md' type="submit">Submit</button>
           </form>
           <p className='px-2 py-2 mt-8 w-50 bg-amber-200'>Item List & Price</p>
           <ol>
            {cart.map((item)=>(
                <div key={item.name}>
                    <p className='mx-2 m-2'>{item.name} - {item.price*item.quantity}</p>
                    <p><button onClick={()=>Decrease(item.name)} className='bg-red-400 text-white p-2 mx-2 mr-5'>Decrease</button>{item.quantity}<button onClick={()=>Increase(item.name)} className='bg-green-400 text-white p-2 mx-5'>Increase</button></p>
                </div>
            ))}
           </ol>
           <p>Total : ${TotalPrice}</p>

        </div>
    );
};

export default Cart;