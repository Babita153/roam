import React from 'react';
import { UserProvider } from './UserContext';
import { CartProvider } from './CartContext';
import { WishlistProvider } from './WishlistContext';
import { OrderProvider } from './OrderContext';
import { JourneyProvider } from './JourneyContext';
import { GalleryProvider } from './GalleryContext';
import { ProductProvider } from './ProductContext';
import { NetworkProvider } from './NetworkContext';
import AppLifecycleHandler from '@/hooks/AppLifecycleHandler';

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <NetworkProvider>
            <UserProvider>
                <AppLifecycleHandler/>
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