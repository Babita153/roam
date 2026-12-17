import {useAppHandler} from '@/hooks';
import React from 'react';
import { NetworkProvider, UserProvider, ProductProvider, CartProvider, WishlistProvider, OrderProvider, JourneyProvider, GalleryProvider } from './index'

const AppHandler = () => {
    useAppHandler();
    return null;
}

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <NetworkProvider>
            <UserProvider>
                <AppHandler/>
                <ProductProvider>
                    <CartProvider>
                        <WishlistProvider>
                            <OrderProvider>
                                <JourneyProvider>
                                    <GalleryProvider>
                                        {children}
                                    </GalleryProvider>
                                </JourneyProvider>
                            </OrderProvider>
                        </WishlistProvider>
                    </CartProvider>
                </ProductProvider>
            </UserProvider>
        </NetworkProvider>
    );
};















// Does the Order of Nesting Matter?
// • In most cases, no: Because your six contexts are independent (useState inside each file does not call the other contexts), putting CartProvider above or below WishlistProvider works identically.
// • Best practice (User at the top): Putting UserProvider on the very outside is a good habit because user authentication (isLoggedIn) is the most foundational data in your app—if a lower provider ever needs to check who is logged in, UserProvider is already above it.