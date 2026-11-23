
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signOut,
  updateProfile,
} from '@react-native-firebase/auth';

import { GoogleSignin } from '@react-native-google-signin/google-signin';

// Firebase instance
const firebaseAuth = getAuth();

// Infer the phone confirmation type from Firebase.
type PhoneConfirmation = Awaited<
  ReturnType<typeof signInWithPhoneNumber>
>;

const initialProfile = {
  name: '',
  email: '',
  country: '',
  city: '',
  phone: '',
  bio: '',
  profileImage: '',
  acceptedTerms: false,
  trips: [] as string[],
  interests: [] as string[],
};

export type UserProfile = typeof initialProfile;

type UserType = {
  isLoggedIn: boolean | null;
  profile: UserProfile | null;
  users: UserProfile[];

  signupStep1: (data: any) => Promise<void>;
  completeProfile: (data: any) => Promise<void>;

  signInUser: (data: {
    email: string;
    password: string;
  }) => Promise<void>;

  signInWithGoogle: () => Promise<void>;

  sendPhoneOTP: (phone: string) => Promise<PhoneConfirmation>;

  verifyPhoneOTP: (
    confirmation: PhoneConfirmation,
    code: string
  ) => Promise<void>;

  clearUserSession: () => Promise<void>;
};

const UserContext = createContext<UserType>({} as UserType);

// Google Sign-In configuration
GoogleSignin.configure({
  webClientId:
    '566562290184-7ca6dv1stl21ms8lv7i5ehagldaqalkj.apps.googleusercontent.com',
});

export const UserProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);

  // Listen for Firebase login/logout changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      firebaseAuth,
      async (firebaseUser) => {
        try {
          if (firebaseUser) {
            const profileKey = `ROAM_PROFILE_${firebaseUser.uid}`;

            const savedProfile = await AsyncStorage.getItem(profileKey);

            const existingProfile: UserProfile = savedProfile
              ? JSON.parse(savedProfile)
              : initialProfile;

            const updatedProfile: UserProfile = {
              ...initialProfile,
              ...existingProfile,
              email: firebaseUser.email || existingProfile.email,
              phone: firebaseUser.phoneNumber || existingProfile.phone,
              name: firebaseUser.displayName || existingProfile.name,
            };

            setProfile(updatedProfile);

            await AsyncStorage.setItem(
              profileKey,
              JSON.stringify(updatedProfile)
            );

            setIsLoggedIn(true);
          } else {
            setProfile(null);
            setIsLoggedIn(false);
          }
        } catch (error) {
          console.log('Authentication state error:', error);
          setIsLoggedIn(!!firebaseUser);
        }
      }
    );

    const loadUsers = async () => {
      try {
        const savedUsers = await AsyncStorage.getItem('ROAM_USER');

        if (savedUsers) {
          setUsers(JSON.parse(savedUsers));
        }
      } catch (error) {
        console.log('Error loading users:', error);
      }
    };

    loadUsers();

    return unsubscribe;
  }, []);

  // Save first signup step
  const signupStep1 = async (data: any) => {
    const { password, ...safeData } = data;

    const newProfile: UserProfile = {
      ...initialProfile,
      ...safeData,
    };

    setProfile(newProfile);

    await AsyncStorage.setItem(
      'ROAM_SIGNUP_DRAFT',
      JSON.stringify(newProfile)
    );
  };

  // Complete signup

const completeProfile = async (data: any) => {
  try {
    const { password, ...safeData } = data;

    const savedDraft = await AsyncStorage.getItem('ROAM_SIGNUP_DRAFT');
    const draft = savedDraft ? JSON.parse(savedDraft) : {};

    const credential = await createUserWithEmailAndPassword(
      firebaseAuth,
      data.email.trim(),
      password
    );

    if (data.name) {
      await updateProfile(credential.user, {
        displayName: data.name,
      });
    }

    const updatedProfile: UserProfile = {
      ...initialProfile,
      ...draft,
      ...safeData,
      email: credential.user.email || data.email,
    };

    const profileKey = `ROAM_PROFILE_${credential.user.uid}`;

    await AsyncStorage.setItem(
      profileKey,
      JSON.stringify(updatedProfile)
    );

    await AsyncStorage.removeItem('ROAM_SIGNUP_DRAFT');

    setProfile(updatedProfile);

    console.log('SIGNUP SUCCESS:', credential.user.uid);

  } catch (error: any) {
    console.log('FIREBASE SIGNUP ERROR CODE:', error.code);
    console.log('FIREBASE SIGNUP ERROR MESSAGE:', error.message);

    throw error;
  }
};

  // const completeProfile = async (data: any) => {
  //   const { password, ...safeData } = data;

  //   const savedDraft = await AsyncStorage.getItem('ROAM_SIGNUP_DRAFT');

  //   const draft = savedDraft ? JSON.parse(savedDraft) : {};

  //   const credential = await createUserWithEmailAndPassword(
  //     firebaseAuth,
  //     data.email.trim(),
  //     password
  //   );

  //   if (data.name) {
  //     await updateProfile(credential.user, {
  //       displayName: data.name,
  //     });
  //   }

  //   const updatedProfile: UserProfile = {
  //     ...initialProfile,
  //     ...draft,
  //     ...safeData,
  //     email: credential.user.email || data.email,
  //   };

  //   const profileKey = `ROAM_PROFILE_${credential.user.uid}`;

  //   await AsyncStorage.setItem(
  //     profileKey,
  //     JSON.stringify(updatedProfile)
  //   );

  //   await AsyncStorage.removeItem('ROAM_SIGNUP_DRAFT');

  //   setProfile(updatedProfile);

  //   const updatedUsers = [
  //     ...users.filter(
  //       user =>
  //         user.email.toLowerCase() !==
  //         updatedProfile.email.toLowerCase()
  //     ),
  //     updatedProfile,
  //   ];

  //   setUsers(updatedUsers);

  //   await AsyncStorage.setItem(
  //     'ROAM_USER',
  //     JSON.stringify(updatedUsers)
  //   );
  // };

  // Email/password login
  const signInUser = async (data: {
    email: string;
    password: string;
  }): Promise<void> => {
    try {
      const email = data.email.trim();

      if (!email || !data.password) {
        throw new Error('Please enter email and password.');
      }

      await signInWithEmailAndPassword(
        firebaseAuth,
        email,
        data.password
      );

      console.log('LOGIN SUCCESS');
    } catch (error: any) {
      console.log('FIREBASE LOGIN ERROR CODE:', error.code);
      console.log('FIREBASE LOGIN ERROR MESSAGE:', error.message);

      throw error;
    }
  };

  // const signInUser = async (data: {
  //   email: string;
  //   password: string;
  // }) => {
  //   await signInWithEmailAndPassword(
  //     firebaseAuth,
  //     data.email.trim(),
  //     data.password
  //   );
  // };

  // Google login
  const signInWithGoogle = async () => {
    await GoogleSignin.hasPlayServices();

    const response = await GoogleSignin.signIn();

    if (response.type !== 'success') {
      throw new Error('Google Sign-In was cancelled.');
    }

    const idToken = response.data.idToken;

    if (!idToken) {
      throw new Error('Google ID token was not received.');
    }

    const googleCredential =
      GoogleAuthProvider.credential(idToken);

    await signInWithCredential(firebaseAuth, googleCredential);
  };

  // Send phone OTP
  const sendPhoneOTP = async (phone: string) => {
    return signInWithPhoneNumber(firebaseAuth, phone);
  };

  // Verify phone OTP
  const verifyPhoneOTP = async (
    confirmation: PhoneConfirmation,
    code: string
  ) => {
    await confirmation.confirm(code);
  };

  // Logout
  const clearUserSession = async () => {
    await signOut(firebaseAuth);

    try {
      await GoogleSignin.signOut();
    } catch (error) {
      console.log('Google sign out error:', error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        isLoggedIn,
        profile,
        users,
        signupStep1,
        completeProfile,
        signInUser,
        signInWithGoogle,
        sendPhoneOTP,
        verifyPhoneOTP,
        clearUserSession,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => useContext(UserContext);






// // import { usePersistedState } from '@/hooks';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import React, { createContext, useContext, useEffect, useState } from 'react'

// const initialProfile = {
//   name: '',
//   email: '',
//   country: '',
//   city: '',
//   phone: '',
//   bio: '',
//   profileImage: '',
//   acceptedTerms: false,
//   trips: [] as string[],
//   interests: [] as string[],
// };

// export type UserProfile = typeof initialProfile;

// type UserType = {
//   isLoggedIn: boolean | null;
//   profile: UserProfile | null;
//   users: UserProfile[];
//   signupStep1: (data: any) => void;
//   completeProfile: (data: any) => void;
//   signInUser: (data: { email: string }) => void;
//   clearUserSession: () => void;
// };

// const UserContext = createContext<UserType>({} as UserType);       //Creating the Context Box

// export const UserProvider = ({ children }: { children: React.ReactNode }) => {         // Provider Wrapper      {object destructuring}:{React's built-in type for anything valid you can render inside JSX}
//   const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
//   const [profile, setProfile] = useState<UserProfile | null>(null);
//   const [users, setUsers] = useState<UserProfile[]>([]);

//   // const [isLoggedIn, setIsLoggedIn] = usePersistedState<boolean>('ROAM_LOGGED_IN',false);
//   // const [profile, setProfile] = usePersistedState('ROAM_PROFILE',initialProfile);
//   // const [users, setUsers] = usePersistedState<any[]>('ROAM_USER',[]);


//   useEffect(() => {
//     const loadUserData = async () => {
//       try {
//         const enteries = await AsyncStorage.multiGet(['ROAM_LOGGED_IN', 'ROAM_PROFILE', 'ROAM_USER']);    //method for read memory
//         const data = Object.fromEntries(enteries);

//         setProfile(data.ROAM_PROFILE ? JSON.parse(data.ROAM_PROFILE) : null);
//         setUsers(data.ROAM_USER ? JSON.parse(data.ROAM_USER) : []);
//         setIsLoggedIn(data.ROAM_LOGGED_IN ? JSON.parse(data.ROAM_LOGGED_IN) : false);
//       } catch (error) {
//         console.log('Error loading user data:', error);
//         setIsLoggedIn(false);
//       }
//     };
//     loadUserData();
//   }, []);


// //Creating a New User
//   const signupStep1 = async (data: any) => {
//     const newProfile = { ...initialProfile, ...data };       // object spread
//     const updatedUsers = [...users, newProfile];             // array spread

//     setProfile(newProfile);
//     setUsers(updatedUsers);
//     setIsLoggedIn(true);

//     await AsyncStorage.multiSet([
//       ['ROAM_PROFILE', JSON.stringify(newProfile)],
//       ['ROAM_USER', JSON.stringify(updatedUsers)],
//       ['ROAM_LOGGED_IN', JSON.stringify(true)],
//     ]);
//   };


//   //updating an existing user
//   const completeProfile = async (data: any) => {
//     const updatedProfile = { ...(profile ?? initialProfile), ...data };
//     const updatedUsers = users.map((u) =>
//       u.email.toLowerCase() === updatedProfile.email.toLowerCase() ? updatedProfile : u
//     );

//     setProfile(updatedProfile);
//     setUsers(updatedUsers);
//     setIsLoggedIn(true);

//     await AsyncStorage.multiSet([
//       ['ROAM_PROFILE', JSON.stringify(updatedProfile)],
//       ['ROAM_USER', JSON.stringify(updatedUsers)],
//       ['ROAM_LOGGED_IN', JSON.stringify(true)],
//     ]);
//   };


//   // finding and logging in a user
//   const signInUser = async (data: { email: string }) => {
//     const matchedUser = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
//     const activeProfile = matchedUser ?? {
//       ...initialProfile,
//       email: data.email,
//       name: 'User',
//     };

//     setProfile(activeProfile);
//     setIsLoggedIn(true);

//     //Saving Multiple Keys Together (method)
//     await AsyncStorage.multiSet([
//       ['ROAM_PROFILE', JSON.stringify(activeProfile)],
//       ['ROAM_LOGGED_IN', JSON.stringify(true)],
//     ]);
//   };

//   const clearUserSession = async () => {
//     setIsLoggedIn(false);
//     setProfile(null);

//     await AsyncStorage.multiSet([
//       ['ROAM_LOGGED_IN', JSON.stringify(false)],
//       ['ROAM_PROFILE', JSON.stringify(null)],
//     ]);
//   };

//   // const signupStep1 = (data: any) => {
//   //   setProfile(data);
//   //   setUsers((prev) => [...prev, data]);
//   //   setIsLoggedIn(true);
//   // };

//   // const completeProfile = (data: any) => {
//   //   setProfile(data);
//   //   setUsers((prev) => [...prev, data]);
//   //   setIsLoggedIn(true);
//   // };

//   // const signInUser = (data: {email: string}) => {
//   //   const matchedUser = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
//   //   if(matchedUser) {
//   //     setProfile(matchedUser);
//   //   } else {
//   //     setProfile({...initialProfile, email: data.email, name: 'User'});
//   //   }
//   //   setIsLoggedIn(true);
//   //  };

//   // const clearUserSession = () => { setIsLoggedIn(false); };

//   return (         //Broadcasting & Reading Data   pass(Context Broadcasts Data to All Screens)
//     <UserContext.Provider value={{ isLoggedIn, profile, users, signupStep1, completeProfile, signInUser, clearUserSession }}>
//       {children}
//     </UserContext.Provider>
//   )
// };

// export const useUserContext = () => useContext(UserContext);