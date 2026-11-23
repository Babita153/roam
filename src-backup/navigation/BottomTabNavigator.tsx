import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Adventures from '@/screens/Main/Adventures/Adventures';
import Essentials from '@/screens/Main/Essentials/Essentials';
import Gallery from '@/screens/Main/Gallery/Gallery';
import Profile from '@/screens/Main/Profile/Profile';
import Home from '@/screens/Main/Home/Home';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator initialRouteName="Home" screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'black', // Active icon/label color
        tabBarInactiveTintColor: 'gray',   // Inactive icon/label color
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons size={size} color={color} name = {focused ? 'home' : 'home-outline'}/>
          ),
        }}
      />

      <Tab.Screen
        name="Essentials"
        component={Essentials}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons size={size} color={color} name = {focused ? 'bag' : 'bag-outline'}/>
          ),
        }}
      />

      <Tab.Screen
        name="Gallery"
        component={Gallery}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons size={size} color={color} name = {focused ? 'camera' : 'camera-outline'}/>
          ),
        }}
      />

      <Tab.Screen
        name="Adventures"
        component={Adventures}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons size={size} color={color} name = {focused ? 'map' : 'map-outline'}/>
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons size={size} color={color} name = {focused ? 'person' : 'person-outline'}/>
          ),
        }}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
