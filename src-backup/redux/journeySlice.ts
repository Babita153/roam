import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Journey = {
    id: string;
    title: string;
    destination: string;
    dates: string;
    notes: string;
};

type State = {
    items: Journey[]
};

const initialState : State = {
    items: []
};

const journeySlice = createSlice({
    name: 'journey',
    initialState, 
    reducers: {
        addJourney: (state, action: PayloadAction<any>) => {
            state.items.unshift(action.payload);
        },

        deleteJourney: (state, action: PayloadAction<any>) => {
            state.items = state.items.filter((item: any) => item.id !== action.payload);
        }
    }
});

export const { addJourney, deleteJourney } = journeySlice.actions;
export default journeySlice.reducer;