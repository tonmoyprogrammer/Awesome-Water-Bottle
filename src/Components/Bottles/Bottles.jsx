import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import "./bottles.css"
import { addCartToLocalStorage, getCartFromLocalStorage } from '../../Utilization/localStorage';
import Cart from '../Cart/Cart';

const Bottles = ({ bottles }) => {
    const getPromise = use(bottles);

    const [addCart, setAddCart] = useState([]);

    const handleAdd = (bottle) => {
        const newAdd = [...addCart, bottle];
        setAddCart(newAdd);
       addCartToLocalStorage(bottle.id)

    }

    useEffect(()=>
    {
        const allCartItem = getCartFromLocalStorage();
       
        const storedItem = [];
        
        for(const id of allCartItem)
        {
            const bottleId = getPromise.find(bottle => bottle.id === id)
            if(bottleId)
            {
                storedItem.push(bottleId)
            }
        }
        setAddCart(storedItem)

    },[])

    const removeItem = (id)=>
    {
        const allCartItem = addCart.filter(bottle => bottle.id !== id)
        setAddCart(allCartItem)
    }
    

    return (
        <div>
            <h1>Total bottle : {getPromise.length}</h1>
            <p>Add bottle to cart : {addCart.length}</p>

            <Cart allCart={addCart} removeItem={removeItem}></Cart>

            <div className="cart-bottles">
                {
                    getPromise.map(bottle => <Bottle key={bottle.id}
                        handleAdd={handleAdd}
                        bottle={bottle}></Bottle>)
                }
            </div>

        </div>
    );
};

export default Bottles;