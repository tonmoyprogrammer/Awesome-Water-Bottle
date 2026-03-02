import React from 'react';
import "./cart.css"
const Cart = ({allCart,removeItem}) => {
 
    return (
        <div style={{
            marginBottom:"20px",
            marginTop:"20px",
            display:"flex",
            gap:"10px"
            
        }}>
            {
                allCart.map(bottle => <div key={bottle.id} className='cart1'>
                        <img src={bottle.img} alt="" />
                        <button onClick={()=>removeItem(bottle.id)}>X</button>
                </div>)
            }
        </div>
    );
};

export default Cart;