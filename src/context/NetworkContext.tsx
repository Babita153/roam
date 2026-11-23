import React, { createContext, useState, useEffect, useContext, useRef } from 'react'
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';

type NetworkType = {
    isConnected: boolean;
};

const NetworkContext = createContext<NetworkType>({} as NetworkType);

export const NetworkProvider = ({ children }: { children: React.ReactNode }) => {
    const [isConnected, setIsConnected] = useState<boolean>(true);
    const isOffline = useRef<boolean>(false);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
            const offline = state.isConnected === false || state.isInternetReachable === false;
            setIsConnected(!offline);

            if (offline && !isOffline.current) {
                isOffline.current = true;

                Toast.show({
                    type: 'networkStatus',
                    text1: 'You seem to be offline, check your connection',
                    // text2: 'Please check your network connection.',
                    props: {
                        status: 'offline',
                    },
                    autoHide: false,
                    position: 'top',
                    topOffset: 120,
                });

            } else if (!offline && isOffline.current) {
                isOffline.current = false;

                Toast.show({
                    type: 'networkStatus',
                    text1: 'Your internet connection is restored',
                    // text2: 'Your internet connection is back.',
                    props: {
                        status: 'online',
                    },
                    visibilityTime: 2000,
                    position: 'top',
                    topOffset: 120,
                });
            }

            // if(offline && !isOffline.current){
            //     isOffline.current = true;
            //     Toast.show({
            //         type: 'networkStatus',
            //         text1: 'You seem to be offline, check your connection',
            //         autoHide: false,
            //         position: 'top',
            //         topOffset: 120,
            //     });
            // } else if (!offline && isOffline.current) {
            //     isOffline.current = false;
            //     Toast.show({
            //         type: 'networkStatus',
            //         text1: 'Your internet connection is restored',
            //         visibilityTime: 2000,
            //         position: 'top',
            //         topOffset: 120,
            //     });
            // }
        });
        return () => unsubscribe();
    }, []);

    return (
        <NetworkContext.Provider value={{ isConnected }}>
            {children}
        </NetworkContext.Provider>
    )
};

export const useNetworkContext = () => useContext(NetworkContext);



