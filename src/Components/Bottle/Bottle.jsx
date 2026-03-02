import React, { useState } from 'react';
import "./bottle.css"

const Bottle = ({bottle,handleAdd}) => {
    const {img,name,seller,price,rating} = bottle;

        const [add,setAdd] = useState(false);
        
        const handleVisited = (bot)=>
        {
           setAdd(!add)
            handleAdd(bot);
            
            
        }
    
    return (
        <div className={`cart ${add? "cart-active" : "cart"}`}>
            <img src={img} alt="There is no image added" />
            <h1>Name :{name} </h1>
            <p className="">Brand  : {seller}</p>
            <p className="">Price : {price}</p>
            <p className="">Remaing : {rating}</p>
            <button onClick={()=>handleVisited(bottle)}>{
                add ? "Added" : "Add"}</button>
            
        </div>
    );
};

export default Bottle;