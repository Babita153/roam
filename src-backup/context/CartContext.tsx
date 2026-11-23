import React, { createContext, useState, useContext } from 'react'
import { Product } from '@/types/product'
import { usePersistedState } from '@/hooks';

export type CartItem = Product & { quantity: number };

type CartType = {
    items: CartItem[];
    addToCart: (product: any) => void;
    increaseQuantity: (id: any) => void;
    decreaseQuantity: (id: any) => void;
    clearCart: () => void;
};

const CartContext = createContext<CartType>({} as CartType);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = usePersistedState<CartItem[]>('ROAM_CART',[]);

    const addToCart = (product: any) => {
        setItems((prev) => {
            const existingItem = prev.find((item) => item.id === product.id);
            if (existingItem) {
                return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const increaseQuantity = (id: any) => {
        setItems((prev) => prev.map((item) => item.id === id ? {...item, quantity: item.quantity + 1} : item));
    };

    const decreaseQuantity = (id: any) => {
        setItems((prev) => prev.map((item) => item.id === id ? {...item, quantity: item.quantity - 1} : item).filter((item) => item.quantity > 0));
    };

    const clearCart = () => {setItems([])};

    return (
        <CartContext.Provider value = {{items, addToCart, increaseQuantity, decreaseQuantity, clearCart}}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);
