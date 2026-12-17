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

export const usePushNotifications = () => {
  const getFirebaseToken = async () => {
    if (!Device.isDevice) {
      Alert.alert('Device Required', 'Use a physical phone for push notifications.');
      return null;
    }

    // const { status: existingStatus } = await Notifications.getPermissionsAsync();
    // let finalStatus = existingStatus;

    // if (existingStatus !== 'granted') {
    //   const { status } = await Notifications.requestPermissionsAsync();
    //   finalStatus = status;
    // }

    // if (finalStatus !== 'granted') {
    //   Alert.alert('Error', 'Notification permission denied!');
    //   return null;
    // }

    // try {
    //   const nativeToken = await Notifications.getDevicePushTokenAsync();
    //   return nativeToken.data;
    // } catch (error) {
    //   console.log('Error fetching token:', error);
    //   return null;
    // }


    // 2. Check current permission; ask only if not already granted
    let { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      const response = await Notifications.requestPermissionsAsync();
      status = response.status;
    }

    // Stop if the user said no
    if (status !== 'granted') {
      Alert.alert('Error', 'Notification permission denied!');
      return null;
    }

    // Fetch and return the token
    try {
      const { data } = await Notifications.getDevicePushTokenAsync();
      return data;
    } catch (error) {
      console.log('Error fetching token:', error);
      return null;
    }
};

return { getFirebaseToken };
};
