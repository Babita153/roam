
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SplashScreen from 'expo-splash-screen';
// import { useEffect } from 'react';

import AppNavigator from './AppNavigator';
// import AuthNavigator from './AuthNavigator';
import { useUserContext } from '@/context/UserContext';

const Stack = createNativeStackNavigator();

void SplashScreen.preventAutoHideAsync();

const RootNavigator = () => {
  const { isLoggedIn } = useUserContext();

  // useEffect(() => {
  //   if (isLoggedIn !== null) {
  //     SplashScreen.hideAsync();
  //   }
  // }, [isLoggedIn]);

  // // Wait for Firebase to check the login status.
  // if (isLoggedIn === null) {
  //   return null;
  // }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
          name="AppNavigator"
          component={AppNavigator}
        />
      {/* {!isLoggedIn ? (
        <>
          <Stack.Screen
            name="AuthNavigator"
            component={AuthNavigator}
          />

          <Stack.Screen
            name="AppNavigator"
            component={AppNavigator}
          />
        </>
      ) : (
        <Stack.Screen
          name="AppNavigator"
          component={AppNavigator}
        />
      )} */}
    </Stack.Navigator>
  );
};

export default RootNavigator;




// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import * as SplashScreen from 'expo-splash-screen';

// // import { useAppSelector } from '../hooks';
// import AppNavigator from './AppNavigator';
// import AuthNavigator from './AuthNavigator';
// import { useUserContext } from '@/context/UserContext';
// import { useEffect } from 'react';

// const Stack = createNativeStackNavigator();

// SplashScreen.preventAutoHideAsync();     // Keep the splash screen visible while loading

// const RootNavigator = () => {
//   const { isLoggedIn } = useUserContext();
//   // const { isLoggedIn } = useAppSelector((state: any) => state.user);

//   useEffect(() => {
//     if (isLoggedIn !== null) { SplashScreen.hideAsync() }
//   }, [isLoggedIn]);

//   if (isLoggedIn === null) { return null };

//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       {!isLoggedIn ? (
//         <>
//           <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
//           <Stack.Screen name="AppNavigator" component={AppNavigator} />
//         </>
//       ) : (
//         <Stack.Screen name="AppNavigator" component={AppNavigator} />
//       )}
//     </Stack.Navigator>
//   );
// };

// export default RootNavigator;
