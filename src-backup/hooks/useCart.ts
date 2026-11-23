import { Product } from '@/types/product';
import { useCartContext } from '@/context/CartContext';
// import { addToCart, clearCart, decreaseQuantity, increaseQuantity } from '../screens/redux/cartSlice';
// import { useAppDispatch } from './useAppDispatch';
// import { useAppSelector } from './useAppSelector';

export const useCart = () => {
  const { items, addToCart, increaseQuantity, decreaseQuantity, clearCart } = useCartContext();

  const handleAddItem = (product: Product) => { addToCart(product) };
  const handleIncrease = (id: string | number) => { increaseQuantity(id) };
  const handleDecrease = (id: string | number) => { decreaseQuantity(id) };

  const cartTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return {
    cartItems: items,
    addToCart: handleAddItem,
    increaseQuantity: handleIncrease,
    decreaseQuantity: handleDecrease,
    clearCart,
    cartTotal, cartCount,
  };
};





// const dispatch = useAppDispatch();
// const cartItems = useAppSelector((state) => state.cart.items);

// const handleAddItem = (product: Product) => {dispatch(addToCart(product));};
// const handleIncrease = (id: string | number) => {dispatch(increaseQuantity(id));};
// const handleDecrease = (id: string | number) => {dispatch(decreaseQuantity(id));};

// // const handleClearCart = (id: string | number) => {
// //   dispatch(clearCart());
// // };

// const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

// // const cartCount = cartItems
// //   .filter(item => item && item.quantity > 0) // Keeps only valid items with quantity
// //   .map(item => item.quantity)               // Converts [{quantity: 2}, {quantity: 3}] into [2, 3]
// //   .reduce((sum, qty) => sum + qty, 0);       // Adds up all the numbers in the array (2 + 3 = 5)

// const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

// // console.log("Total Quantities Count:", cartCount);

// // const cartCount = cartItems.length;
// // console.log("============",cartCount);

