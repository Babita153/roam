import Constants, { ExecutionEnvironment } from 'expo-constants';

export const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

export const MOCK_EXPO_USER = {
  uid: 'expo-test-user-123',
  email: 'test@roam.app',
  displayName: 'Test Traveler',
};
