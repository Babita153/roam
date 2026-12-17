import { useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isExpoGo } from '@/constants/expoGo';

import Toast from 'react-native-toast-message';
import { useNetInfo } from '@react-native-community/netinfo';

import { useUserContext } from '@/context/UserContext';
import { auth, db } from '@/constants/firebase';

let firebaseFirestore: any = null;
if (!isExpoGo) {
  firebaseFirestore = require('@react-native-firebase/firestore');
}

export const useAppHandler = () => {
  const { isLoggedIn, clearUserSession } = useUserContext();
  const netInfo = useNetInfo();

  // Helper to update Firestore presence using modular API
  const updateOnlineStatus = async (status: boolean) => {
    if (isExpoGo) return;

    const uid = auth?.currentUser?.uid;
    if (!uid || (!isLoggedIn && status === true)) return;

    try {
      const { collection, doc, setDoc, serverTimestamp } = firebaseFirestore;
      await setDoc(
        doc(collection(db, 'users'), uid),
        {
          isOnline: status,
          lastSeen: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (err) {
      console.error('Failed to update online status:', err);
    }
  };

  // React to network changes while app is active
  useEffect(() => {
    if (!isLoggedIn) return;
    const isOnline =
      AppState.currentState === 'active' &&
      Boolean(netInfo.isConnected && netInfo.isInternetReachable !== false);
    updateOnlineStatus(isOnline);
  }, [isLoggedIn, netInfo.isConnected, netInfo.isInternetReachable]);

  // AppState background/foreground handler
  useEffect(() => {
    if (isLoggedIn === null) return;
    let backgroundTime: number | null = null;

    const subscription = AppState.addEventListener(
      'change',
      async (state: AppStateStatus) => {
        if (state === 'background' || state === 'inactive') {
          backgroundTime = Date.now();
          await AsyncStorage.setItem('ROAM_BACKGROUND_TIME', String(backgroundTime));
          await updateOnlineStatus(false);
        }

        if (state === 'active') {
          const savedTime = await AsyncStorage.getItem('ROAM_BACKGROUND_TIME');
          await AsyncStorage.removeItem('ROAM_BACKGROUND_TIME');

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
              return;
            }
          }

          if (isLoggedIn) {
            const hasInternet = Boolean(
              netInfo.isConnected && netInfo.isInternetReachable !== false
            );
            await updateOnlineStatus(hasInternet);
          }
        }
      }
    );

    return () => subscription.remove();
  }, [isLoggedIn, clearUserSession, netInfo.isConnected, netInfo.isInternetReachable]);

  return null;
};




// import { useEffect } from 'react';
// import { AppState, AppStateStatus } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import Toast from 'react-native-toast-message';
// import { useNetInfo } from '@react-native-community/netinfo';
// import { collection, doc, setDoc, serverTimestamp } from '@react-native-firebase/firestore';

// import { useUserContext } from '@/context/UserContext';
// import { auth, db } from '@/constants/firebase';

// export const useAppHandler = () => {
//     const { isLoggedIn, clearUserSession } = useUserContext();
//     const netInfo = useNetInfo();

//     // Helper to update Firestore presence using modular API
//     const updateOnlineStatus = async (status: boolean) => {
//         const uid = auth.currentUser?.uid;
//         if (!uid || (!isLoggedIn && status === true)) return;
//         //   if (!uid) return;

//         try {
//             await setDoc(doc(collection(db, 'users'), uid), {
//                 isOnline: status,
//                 lastSeen: serverTimestamp(),
//             }, { merge: true });
//         } catch (err) {
//             console.error('Failed to update online status:', err);
//         }
//     };


//     // React to network changes while app is active
//     useEffect(() => {
//         if (!isLoggedIn) return;
//         const isOnline = AppState.currentState === 'active' && Boolean(netInfo.isConnected && netInfo.isInternetReachable !== false);
//         updateOnlineStatus(isOnline);
//     }, [isLoggedIn, netInfo.isConnected, netInfo.isInternetReachable]);
    


//     //AppState background/foreground handler
//     useEffect(() => {
//         if (isLoggedIn === null) return;
//         let backgroundTime: number | null = null;

//         const subscription = AppState.addEventListener('change', async (state: AppStateStatus) => {
//             if (state === 'background' || state === 'inactive') {
//                 backgroundTime = Date.now();
//                 await AsyncStorage.setItem('ROAM_BACKGROUND_TIME', String(backgroundTime));
//                 await updateOnlineStatus(false);
//             }

//             if (state === 'active') {
//                 const savedTime = await AsyncStorage.getItem('ROAM_BACKGROUND_TIME');
//                 await AsyncStorage.removeItem('ROAM_BACKGROUND_TIME');

//                 if (savedTime && isLoggedIn) {
//                     const timeAway = Date.now() - Number(savedTime);
//                     if (timeAway >= 30 * 1000) {
//                         await clearUserSession(); // This already sets isOnline: false first
//                         Toast.show({
//                             type: 'sessionExpired',
//                             text1: 'Your session has expired. Please log in again.',
//                             position: 'bottom',
//                             bottomOffset: 84,
//                             visibilityTime: 4000,
//                         });
//                         return; // Stop here so it doesn't mark them online below
//                     }
//                 }

//                 if (isLoggedIn) {
//                     const hasInternet = Boolean(netInfo.isConnected && netInfo.isInternetReachable !== false);
//                     await updateOnlineStatus(hasInternet);
//                 }
//             }
//         });

//         return () => subscription.remove();
//     }, [isLoggedIn, clearUserSession, netInfo.isConnected, netInfo.isInternetReachable]);

//     return null;
// };






// // const AppLifecycleHandler = () => {
// //     const { isLoggedIn, clearUserSession } = useUserContext();

// //     useEffect(() => {
// //         if (isLoggedIn === null) return;
// //         let backgroundTime: number | null = null;

// //         const subscription = AppState.addEventListener('change', async (state) => {
// //             // When app goes to background
// //             if (state === 'background') {
// //                 backgroundTime = Date.now();
// //                 await AsyncStorage.setItem('ROAM_BACKGROUND_TIME', String(backgroundTime));

// //                 console.log('App is in background');
// //             }

// //             // When app comes to foreground
// //             if (state === 'active') {
// //                 console.log('App is in foreground');
// //                 const savedTime = await AsyncStorage.getItem('ROAM_BACKGROUND_TIME');

// //                 if (savedTime && isLoggedIn) {
// //                     const timeAway = Date.now() - Number(savedTime);

// //                     if (timeAway >= 30 * 1000) {
// //                         await clearUserSession();

// //                         Toast.show({
// //                             type: 'sessionExpired',
// //                             text1: 'Your session has expired. Please log in again.',
// //                             position: 'bottom',
// //                             bottomOffset: 84,
// //                             visibilityTime: 4000,
// //                         });

// //                         console.log('Session expired');
// //                     }

// //                     // // Logout after 30 minutes
// //                     // if (timeAway >= 30 * 60 * 1000) {
// //                     //   await clearUserSession();
// //                     //   console.log('Session expired');
// //                     // }

// //                     await AsyncStorage.removeItem('ROAM_BACKGROUND_TIME');
// //                 }
// //             }
// //         }
// //         );
