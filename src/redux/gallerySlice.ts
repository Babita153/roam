import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type GalleryPhoto = {
    id: string;
    uri: string;
    title: string;
    latitude?: number;
    longitude?: number;
    journeyId?: string | null;
    // createdAt: string
};

type State = {
    items: GalleryPhoto[]
};

const initialState : State = {
    items: []
};

const gallerySlice = createSlice({
    name: 'gallery',
    initialState, 
    reducers: {
        addPhoto: (state, action: PayloadAction<GalleryPhoto>) => {
            state.items.unshift(action.payload);
        },

        deletePhoto: (state, action: PayloadAction<any>) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
        }
    }
});

export const { addPhoto, deletePhoto } = gallerySlice.actions;
export default gallerySlice.reducer;