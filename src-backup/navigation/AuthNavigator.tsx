import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Started from '@/screens/Started';
import AuthScreen from '../screens/Auth/AuthScreen';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Started" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Started" component={Started} />
      <Stack.Screen name="AuthScreen" component={AuthScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;