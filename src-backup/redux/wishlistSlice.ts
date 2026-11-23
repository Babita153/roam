import { createSlice, PayloadAction } from '@reduxjs/toolkit';

 import { Product } from '@/types/product';

 type WishlistState = {
    items: Product[];
 }

 const initialState : WishlistState = {
    items:[],
 }

 const wishlistSlice = createSlice({
    name:'wishlist',
    initialState,
    reducers: {
        toggleWishlist : (state, action: PayloadAction<any>) => {
            const product = action.payload;
            const exists = state.items.find((item) => item.id === product.id);
            if(exists) {
                state.items = state.items.filter((item) => item.id !== product.id);
            } else {
                state.items.push(product);
            }
        }
    }
 });

 export const { toggleWishlist } = wishlistSlice.actions;
 export default wishlistSlice.reducer;