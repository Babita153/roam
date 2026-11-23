import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ProductOrder = {
    id: string;
    date: string;
    items: any[];
    total: number;
    address: string;
}

type OrderState = {
    placedOrder: ProductOrder[];
}

const initialState: OrderState = {
    placedOrder: [],
};

export const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        addOrder: (state, action: PayloadAction<ProductOrder>) => {
            state.placedOrder.unshift(action.payload);
        },

        clearOrder: (state) => {
            state.placedOrder = [];
        },

    },
});

export const { addOrder, clearOrder } = orderSlice.actions;
export default orderSlice.reducer;