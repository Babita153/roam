import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CreateJourney from '@/screens/Main/Adventures/CreateJourney';
import SaveJourney from '@/screens/Main/Adventures/SaveJourney';
import AddCart from '@/screens/Main/Essentials/AddCart';
import Checkout from '@/screens/Main/Essentials/Checkout';
import ProductDetails from '@/screens/Main/Essentials/ProductDetails';
import WishlistScreen from '@/screens/Main/Essentials/WishlistScreen';
import CameraScreen from '@/screens/Main/Gallery/CameraScreen';
import EditProfile from '@/screens/Main/Profile/EditProfile';
import BottomTabNavigator from './BottomTabNavigator';
import PhotoPreview from '@/screens/Main/Gallery/PhotoPreview';
import Order from '@/screens/Main/Essentials/Order';
import OrderDetails from '@/screens/Main/Essentials/OrderDetails';
import NotificationsScreen from '@/screens/Main/NotificationsScreen';

import ChatListScreen from '@/screens/Main/chat/ChatListScreen';
import ChatScreen from '@/screens/Main/chat/ChatScreen';
import NewChatScreen from '@/screens/Main/chat/NewChatScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const handleOption = {
    gestureEnabled: false, // Turns off iOS swipe-back
    headerBackVisible: false, // Hides default header back arrow
  };
  return (
    <Stack.Navigator screenOptions={{ headerShown: false,  animation: 'slide_from_right' }}>
      <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />

      <Stack.Screen name="CameraScreen" component={CameraScreen} options={handleOption} />
      <Stack.Screen name="PhotoPreview" component={PhotoPreview} options={handleOption} />

      <Stack.Screen name="CreateJourney" component={CreateJourney} options={handleOption} />
      <Stack.Screen name="SaveJourney" component={SaveJourney} options={handleOption} />

      <Stack.Screen name="EditProfile" component={EditProfile} options={handleOption} />

      <Stack.Screen name="ProductDetails" component={ProductDetails} options={handleOption} />
      <Stack.Screen name="AddCart" component={AddCart} options={handleOption} />
      <Stack.Screen name="Checkout" component={Checkout} options={handleOption} />
      <Stack.Screen name="WishlistScreen" component={WishlistScreen} options={handleOption} />
      <Stack.Screen name="Order" component={Order} options={handleOption} />
      <Stack.Screen name="OrderDetails" component={OrderDetails} options={handleOption} />

      <Stack.Screen name="Notifications" component={NotificationsScreen} options={handleOption} />

      <Stack.Screen name="ChatList" component={ChatListScreen} options={handleOption}/>
      <Stack.Screen name="NewChat" component={NewChatScreen} options={handleOption}/>
      <Stack.Screen name="Chat" component={ChatScreen} options={handleOption}/>
    </Stack.Navigator>
  );
};

export default AppNavigator;
