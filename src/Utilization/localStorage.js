const getCartFromLocalStorage = ()=>
{
    const getItem = localStorage.getItem("cart");
    if(getItem)
    {
        const itemParse = JSON.parse(getItem);
        return itemParse;
    }
    return [];
}

const addCartToLocalStorage = id =>
{
    const getCart = getCartFromLocalStorage();
    const newCart = [...getCart,id];
    saveCartToLocalStorage(newCart)

}

const saveCartToLocalStorage = cart=>
{
    const itemStringified = JSON.stringify(cart);
    localStorage.setItem("cart",itemStringified)
}
export{getCartFromLocalStorage,addCartToLocalStorage}