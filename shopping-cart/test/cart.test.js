/*1. addItem 
○ Positive: Add a new item with a valid name and quantity. 
○ Negative: Add an item with a negative quantity. 
○ Edge Case: Add an item with a quantity of 0. 
2. removeItem 
○ Positive: Remove an existing item from the cart. 
○ Negative: Attempt to remove an item not in the cart. 
1 
○ Edge Case: Remove the last item from the cart. 
3. getTotalItems 
○ Positive: Calculate the total number of items correctly. 
○ Negative: Handle an empty cart. 
○ Edge Case: Calculate with large quantities.*/

const { addItem, removeItem, getTotalItems } = require('../cart.js');

describe("Shopping-cart",function(){

describe("addItem", function() {

   test("should add a new item with a valid name and quantity", ()=> {
       const  cart={};
       addItem(cart, 'Apple', 5);
       expect(cart.Apple).toBe(5);
   });
    test("should add a quantity if the item aready exist with a valid name and quantity", () => {
       const  cart={Apple: 5};
       addItem(cart, 'Apple', 3);
       expect(cart.Apple).toBe(8);
   });

   test("should not add an item with a negative quantity", () => {
        const  cart={};
        addItem(cart, 'Banana', -2);
        expect(cart.Banana).toBeUndefined();
   });
   test("should not add an item with a quantity of 0", () => {
      const cart={};
      addItem(cart, 'papaya', 0);
      expect(cart.papaya).toBeUndefined();
   });

});
describe ("removeItem", function() {
   test("Remove an existing item from the cart", () => {
      const  cart={Apple: 5,
                   Orange: 7 };
      removeItem(cart, 'Apple');
      expect(cart.Apple).toBeUndefined();
   });
    test("Attempt to remove an item not in the cart", () =>{
        const cart={ Apple: 6}
        removeItem(cart,'Banana');
        expect(cart.Apple).toBe(6);      
   });
    test("Remove the last item from the cart", () =>{
       const cart={ Apple: 6}
        removeItem(cart,'Apple');
        expect(Object.keys(cart).length).toBe(0);   
   });
});
describe ( "getTotalItems", function() {
   test("should Calculate the total number of items correctly", () => {
      const  cart={Apple: 5,
                   Orange: 7 };
      
      expect(getTotalItems(cart)).toBe(12);
   });
    test("Should Handle an empty cart ", () =>{
        const cart={}
        expect(getTotalItems(cart)).toBe(0);      
   });
    test("should Calculate with large quantities", () =>{
       const cart={ Apple: 100000,
                    Banana: 500000
       }
       expect(getTotalItems(cart)).toBe(600000);  
   });
});
});

