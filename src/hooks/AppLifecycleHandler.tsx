import { useEffect } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

import { useUserContext } from '@/context/UserContext';

const AppLifecycleHandler = () => {
    const { isLoggedIn, clearUserSession } = useUserContext();

    useEffect(() => {
        if (isLoggedIn === null) return;
        let backgroundTime: number | null = null;

        const subscription = AppState.addEventListener('change', async (state) => {
            // When app goes to background
            if (state === 'background') {
                backgroundTime = Date.now();
                await AsyncStorage.setItem('ROAM_BACKGROUND_TIME', String(backgroundTime));

                console.log('App is in background');
            }

            // When app comes to foreground
            if (state === 'active') {
                console.log('App is in foreground');
                const savedTime = await AsyncStorage.getItem('ROAM_BACKGROUND_TIME');

                if (savedTime && isLoggedIn) {
                    const timeAway = Date.now() - Number(savedTime);

                    if (timeAway >= 30 * 1000) {
                        await clearUserSession();

                        Toast.show({
                            type: 'sessionExpired',
                            text1: 'Your session has expired. Please log in again.',
                            position: 'bottom',
                            bottomOffset: 84,
                            visibilityTime: 4000,
                        });

                        console.log('Session expired');
                    }

                    // // Logout after 30 minutes
                    // if (timeAway >= 30 * 60 * 1000) {
                    //   await clearUserSession();
                    //   console.log('Session expired');
                    // }

                    await AsyncStorage.removeItem('ROAM_BACKGROUND_TIME');
                }
            }
        }
        );
        return () => subscription.remove();
    }, [isLoggedIn, clearUserSession]);
    return null;
};

export default AppLifecycleHandler;
