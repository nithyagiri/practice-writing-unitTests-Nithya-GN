function addItem(cart, item, quantity) {
    if (!item || typeof (quantity) !== 'number' || quantity <= 0){
        return cart
    }
      if  (cart[item])
      {
        cart[item] += quantity;
      }
      else
      {
        cart[item] = quantity;
      }
      return cart;
    }
    
function removeItem(cart, item)
{
    if (cart[item])
    {
        delete cart[item];
    }
    return cart;
}

function getTotalItems(cart)
{
    return Object.values(cart).reduce((totalSum, qty) => totalSum + qty, 0);
}
// Export the function
module.exports = {addItem, removeItem, getTotalItems};