import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import "./bottles.css"

const Bottles = ({ bottles }) => {
    const getPromise = use(bottles);

    const [addCart,setAddCart] = useState([]);

    const handleAdd = (id)=>
    {
        console.log(id)
        const newAdd = [...addCart,id];
        setAddCart(newAdd);
    }
   
    return (
        <div>
            <h1>Total bottle : {getPromise.length}</h1>
            <p>Add bottle to cart : {addCart.length}</p>

            <div className="cart-bottles">
            {
                    getPromise.map(bottle =><Bottle key={bottle.id}
                        handleAdd={handleAdd}
                         bottle={bottle}></Bottle> )
            }
            </div>

        </div>
    );
};

export default Bottles;