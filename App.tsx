// import { store } from '@/screens/redux/store';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StyleSheet, Text, View } from 'react-native';
import Toast, { BaseToastProps } from 'react-native-toast-message';

import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';

import { requestNotificationPermission, setupNotificationChannel} from '@/services';
// import { Provider } from 'react-redux';

import RootNavigator from '@/navigation/RootNavigator';
import { RootProvider } from '@/context';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 }, },
});

const toastConfig = {
  customSuccess: ({ text1 }: BaseToastProps) => {
    const isRemoval = text1?.toLowerCase().includes('removed');
    return (
      <View style={styles.customToastContainer}>
        {!isRemoval && (
          <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
        )}
        <Text style={styles.toastText}>{text1}</Text>
      </View>
    );
  },

  networkStatus: ({ text1 }: BaseToastProps) => {
    const message = text1?.toLowerCase() || '';
    const isOffline = message.includes('offline') || message.includes('no network') || message.includes('no internet');

    return (
      <View style={[styles.customToastContainer, { backgroundColor: isOffline ? '#DC2626' : '#16A34A' }]}>
        <Ionicons name={isOffline ? 'cloud-offline-outline' : 'wifi-outline'} size={18} color="#FFFFFF" />
        <Text style={styles.toastText}>{text1}</Text>
      </View>
    );
  },

  sessionExpired: ({ text1 }: BaseToastProps) => (
    <View style={[styles.customToastContainer, { backgroundColor: '#DC2626' }]}>
      <Ionicons name="time-outline" size={20} color="#FFFFFF" />
      <Text style={styles.toastText}>{text1}</Text>
    </View>
  ),
};

const App = () => {
  useEffect(() => {
    // Set up notifications when ROAM starts
    const initializeNotifications = async () => {
      await setupNotificationChannel();
      await requestNotificationPermission();
    };

    initializeNotifications();

    // Listen for notifications received while app is open
    const receiveListener = Notifications.addNotificationReceivedListener(notification => {
        console.log('ROAM notification received:', notification);
      });

    // Listen when user taps a notification
    const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
        const data = response.notification.request.content.data;
        console.log('Notification tapped:', data);
      });

    // Remove listeners when component unmounts
    return () => {
      receiveListener.remove();
      responseListener.remove();
    };
  }, []);

  return (
    // <Provider store={store}>
    <RootProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <RootNavigator />
          <Toast config={toastConfig} />
        </NavigationContainer>
      </QueryClientProvider>
    </RootProvider>
    // </Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  customToastContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 18,
    marginHorizontal: 20,
    gap: 10,
    elevation: 5,
  },

  toastText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
