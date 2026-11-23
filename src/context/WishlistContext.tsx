import React, { createContext, useContext, useState } from 'react'

import { Product } from '@/types/product';
import { usePersistedState } from '@/hooks';

type WishlistType = {
    items: Product[];
    toggleWishlist: (product: any) => void;
    clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistType>({} as WishlistType);

export const WishlistProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = usePersistedState<Product[]>('ROAM_WISHLIST',[]);      //(key, value)

    const toggleWishlist = (product: any) => {
        setItems((prev) => {
            const exists = prev.find((item) => item.id === product.id);
            if (exists) {
                return prev.filter((item) => item.id !== product.id);
            }
            return [...prev, product];
        });
    };

    const clearWishlist = async() => {setItems([])};

    return (
        <WishlistContext.Provider value={{ items, toggleWishlist, clearWishlist }}>
            {children}
        </WishlistContext.Provider>
    )
};

export const useWishlistContext = () => useContext(WishlistContext);