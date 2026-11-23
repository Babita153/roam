import { usePersistedState } from '@/hooks';
import React, { createContext, useContext, useState } from 'react'

type ProductOrder = {
    id: string;
    date: string;
    items: any[];
    total: number;
    address: string;
};

type OrderType = {
    order: ProductOrder[];
    addOrder: (Order: ProductOrder) => void;
    // deleteOrder: () => void;
    // clearOrder: () => void;
};

const OrderContext = createContext<OrderType>({} as OrderType)

export const OrderProvider = ({ children }: { children: React.ReactNode }) => {
    const [order, setOrder] = usePersistedState<ProductOrder[]>('ROAM_ORDER',[]);

    const addOrder = (order: ProductOrder) => {
        setOrder((prev) => [order, ...prev]);
     };
    // const deleteOrder = () => { setOrder([])};
    // const clearOrder = async() => { setOrder([])};

    return (
        <OrderContext.Provider value={{ order, addOrder}}>
            {children}
        </OrderContext.Provider>
    )
};

export const useOrderContext = () => useContext(OrderContext);

