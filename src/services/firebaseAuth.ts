import { isExpoGo} from '@/constants/expoGo';

import { auth } from '@/constants/firebase';


let firebaseAuthModule: any = null;
let GoogleSignin: any = null;

if (!isExpoGo) {
  firebaseAuthModule = require('@react-native-firebase/auth');
  GoogleSignin = require('@react-native-google-signin/google-signin').GoogleSignin;
  GoogleSignin.configure({
    webClientId: '566562290184-7ca6dv1stl21ms8lv7i5ehagldaqalkj.apps.googleusercontent.com',
  });
}

const mockUser = {
  uid: 'expo-test-user-123',
  email: 'test@roam.app',
  displayName: 'Test User',
};

// Email Sign-In
export const signInWithEmail = async (email: string, password: string) => {
  if (isExpoGo) return { user: mockUser };
  return firebaseAuthModule.signInWithEmailAndPassword(auth, email.trim(), password);
};

// Email Sign-Up
export const signUpWithEmail = async (email: string, password: string) => {
  if (isExpoGo) return { user: mockUser };
  return firebaseAuthModule.createUserWithEmailAndPassword(auth, email.trim(), password);
};

// Google Sign-In
export const signInWithGoogle = async () => {
  if (isExpoGo) return { user: mockUser };
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  if (response.type !== 'success') {
    throw new Error('Google Sign-In was cancelled.');
  }
  const idToken = response.data.idToken;
  if (!idToken) {
    throw new Error('Google ID token was not received.');
  }
  const credential = firebaseAuthModule.GoogleAuthProvider.credential(idToken);
  return firebaseAuthModule.signInWithCredential(auth, credential);
};

// Listen for login/logout changes
export const subscribeToAuthChanges = (callback: (user: any) => void) => {
  if (isExpoGo) {
    callback(mockUser);
    return () => {};
  }
  return firebaseAuthModule.onAuthStateChanged(auth, callback);
};

// Logout
export const logoutUser = async () => {
  if (isExpoGo) return;
  await firebaseAuthModule.signOut(auth);
  try {
    await GoogleSignin.signOut();
  } catch {
    console.log('Firebase logout is already completed.');
  }
};



// import { GoogleAuthProvider, signInWithCredential, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from '@react-native-firebase/auth';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';

// import { auth } from '@/constants/firebase';

// GoogleSignin.configure({webClientId:'566562290184-7ca6dv1stl21ms8lv7i5ehagldaqalkj.apps.googleusercontent.com'});

// // Email Sign-In
// export const signInWithEmail = async (email: string, password: string) => {
//   return signInWithEmailAndPassword(auth,email.trim(),password);
// };

// // Email Sign-Up
// export const signUpWithEmail = async (email: string, password: string) => {
//   return createUserWithEmailAndPassword(auth,email.trim(),password);
// };

// // Google Sign-In
// export const signInWithGoogle = async () => {
//   await GoogleSignin.hasPlayServices();
//   const response = await GoogleSignin.signIn();
//   if (response.type !== 'success') {
//     throw new Error('Google Sign-In was cancelled.');
//   }
//   const idToken = response.data.idToken;
//   if (!idToken) {
//     throw new Error('Google ID token was not received.');
//   }
//   const credential = GoogleAuthProvider.credential(idToken);
//   return signInWithCredential(auth, credential);
// };

// // // Send phone OTP
// // export const sendPhoneOTP = async (phoneNumber: string) => {
// //   return signInWithPhoneNumber(auth, phoneNumber);
// // };

// // // Verify OTP
// // export const verifyPhoneOTP = async (confirmation: Awaited<ReturnType<typeof sendPhoneOTP>>,code: string) => {
// //   return confirmation.confirm(code);
// // };

// // Listen for login/logout changes
// export const subscribeToAuthChanges = (callback: (user: typeof auth.currentUser) => void) => {
//   return onAuthStateChanged(auth, callback);
// };

// // Logout
// export const logoutUser = async () => {
//   await signOut(auth);
//   try {
//     await GoogleSignin.signOut();
//   } catch {
//     console.log('Firebase logout is already completed.');
//   }
// };
