import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { Product } from "@/types/product";

export type CartItem = Product & { quantity: number };

type CartState = {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<any>) => {
            const existingItem = state.items.find((item: any) => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
        },

        increaseQuantity: (state, action: PayloadAction<any>) => {
            const item = state.items.find((item) => item.id === action.payload);
            if (item) {
                item.quantity += 1;
            }
        },
        
        decreaseQuantity: (state, action: PayloadAction<any>) => {
            const item = state.items.find((item) => item.id === action.payload);
            if (item) {
                if (item.quantity === 1) {
                    state.items = state.items.filter((i) => i.id !== action.payload);
                } else {
                    item.quantity -= 1;
                }
            }
        },

        clearCart: (state) => {
            // state.items.length = 0;
            state.items = [];
        },
        // clearCart: () => initialState

    }
});

export const { addToCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
