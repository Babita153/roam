import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Alert } from 'react-native';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldShowBanner: true,
        shouldShowList: true,
        shouldSetBadge: false,
    }),
});

export const useNotifications = () => {
    const getFirebaseToken = async () => {
        if (!Device.isDevice) {
            alert('Must use a real physical phone for push notifications!');
            return null;
        }

        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }

        if (finalStatus !== 'granted') {
            Alert.alert('Error', 'Notifications permissions were denied!');
            return null;
        }

        try {
            const nativeToken = await Notifications.getDevicePushTokenAsync();
            return nativeToken.data;
        } catch (error) {
            console.log('Error fetching:', error);
            return null;
        }
    };

    return { getFirebaseToken };
};