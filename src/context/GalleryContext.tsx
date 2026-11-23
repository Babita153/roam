import { usePersistedState } from '@/hooks';
import React, { createContext, useState, useContext } from 'react'

export type GalleryPhoto = {
    id: string;
    uri: string;
    title: string;
    latitude?: number;
    longitude?: number;
    journeyId?: string | null;
};

type GalleryType = {
    items: GalleryPhoto[];
    addPhoto: (photo: GalleryPhoto) => void;
    deletePhoto: (id: any) => void;
};

const GalleryContext = createContext<GalleryType>({} as GalleryType);

export const GalleryProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = usePersistedState<GalleryPhoto[]>('ROAM_GALLERY',[]);

    const addPhoto = (photo: GalleryPhoto) => {
        setItems((prev) => [photo, ...prev]);
    };

    const deletePhoto = (id: any) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <GalleryContext.Provider value = {{items, addPhoto, deletePhoto}}>
            {children}
        </GalleryContext.Provider>
    );
};

export const useGalleryContext = () => useContext(GalleryContext);
