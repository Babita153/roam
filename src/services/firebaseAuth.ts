
import {
  getAuth,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPhoneNumber,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from '@react-native-firebase/auth';

import { GoogleSignin } from '@react-native-google-signin/google-signin';

const firebaseAuth = getAuth();

GoogleSignin.configure({
  webClientId:
    '566562290184-7ca6dv1stl21ms8lv7i5ehagldaqalkj.apps.googleusercontent.com',
});

// Email Sign-In
export const signInWithEmail = async (
  email: string,
  password: string,
) => {
  return signInWithEmailAndPassword(
    firebaseAuth,
    email.trim(),
    password,
  );
};

// Email Sign-Up
export const signUpWithEmail = async (
  email: string,
  password: string,
) => {
  return createUserWithEmailAndPassword(
    firebaseAuth,
    email.trim(),
    password,
  );
};

// Google Sign-In
export const signInWithGoogle = async () => {
  await GoogleSignin.hasPlayServices();

  const response = await GoogleSignin.signIn();

  if (response.type !== 'success') {
    throw new Error('Google Sign-In was cancelled.');
  }

  const idToken = response.data.idToken;

  if (!idToken) {
    throw new Error('Google ID token was not received.');
  }

  const credential = GoogleAuthProvider.credential(idToken);

  return signInWithCredential(firebaseAuth, credential);
};

// Send phone OTP
export const sendPhoneOTP = async (phoneNumber: string) => {
  return signInWithPhoneNumber(firebaseAuth, phoneNumber);
};

// Verify OTP
export const verifyPhoneOTP = async (
  confirmation: Awaited<ReturnType<typeof sendPhoneOTP>>,
  code: string,
) => {
  return confirmation.confirm(code);
};

// Listen for login/logout changes
export const subscribeToAuthChanges = (
  callback: (user: typeof firebaseAuth.currentUser) => void,
) => {
  return onAuthStateChanged(firebaseAuth, callback);
};

// Logout
export const logoutUser = async () => {
  await signOut(firebaseAuth);

  try {
    await GoogleSignin.signOut();
  } catch {
    // Firebase logout is already completed.
  }
};
