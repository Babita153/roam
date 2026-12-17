import AsyncStorage from '@react-native-async-storage/async-storage';
import { isExpoGo } from '@/constants/expoGo';

import React, { createContext, useContext, useEffect, useState } from 'react';

import { auth, db } from '@/constants/firebase';


let firebaseAuth: any = null;
let firebaseFirestore: any = null;
let GoogleSignin: any = null;

if (!isExpoGo) {
  firebaseAuth = require('@react-native-firebase/auth');
  firebaseFirestore = require('@react-native-firebase/firestore');
  GoogleSignin = require('@react-native-google-signin/google-signin').GoogleSignin;

  GoogleSignin.configure({
    webClientId: '566562290184-7ca6dv1stl21ms8lv7i5ehagldaqalkj.apps.googleusercontent.com',
    iosClientId: '566562290184-2u5sf2388fk7mm1683dts9juurgvplnu.apps.googleusercontent.com',
  });
}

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
  signInUser: (data: { email: string; password: string }) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  clearUserSession: () => Promise<void>;
};

const UserContext = createContext<UserType>({} as UserType);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);

  // Listen for Firebase login/logout changes
  useEffect(() => {
    if (isExpoGo) {
      const mockProfile: UserProfile = {
        ...initialProfile,
        name: 'Test Traveler',
        email: 'test@roam.app',
        country: 'India',
        city: 'Mohali',
        bio: 'Testing Chat & Voice in Expo Go',
        acceptedTerms: true,
        trips: ['Road trips'],
        interests: ['Photography'],
      };
      setProfile(mockProfile);
      setIsLoggedIn(true);
      return;
    }

    const unsubscribe = firebaseAuth.onAuthStateChanged(
      auth,
      async (firebaseUser: any) => {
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
    await AsyncStorage.setItem('ROAM_SIGNUP_DRAFT', JSON.stringify(newProfile));
  };

  // Complete signup
  const completeProfile = async (data: any) => {
    if (isExpoGo) {
      const { password, ...safeData } = data;
      const updatedProfile = { ...(profile ?? initialProfile), ...safeData };
      setProfile(updatedProfile);
      setIsLoggedIn(true);
      return;
    }

    try {
      const { password, ...safeData } = data;

      if (!password || !data.email?.trim()) {
        throw new Error('Email and password are required.');
      }

      const savedDraft = await AsyncStorage.getItem('ROAM_SIGNUP_DRAFT');
      const draft = savedDraft ? JSON.parse(savedDraft) : {};

      const credential = await firebaseAuth.createUserWithEmailAndPassword(
        auth,
        data.email.trim(),
        password
      );

      if (data.name) {
        await firebaseAuth.updateProfile(credential.user, { displayName: data.name });
      }

      const updatedProfile: UserProfile = {
        ...initialProfile,
        ...draft,
        ...safeData,
        email: credential.user.email || data.email,
      };

      const profileKey = `ROAM_PROFILE_${credential.user.uid}`;

      await AsyncStorage.setItem(profileKey, JSON.stringify(updatedProfile));
      await AsyncStorage.removeItem('ROAM_SIGNUP_DRAFT');

      setProfile(updatedProfile);
      setIsLoggedIn(true);
      setUsers(prev => [...prev, updatedProfile]);

      console.log('FIREBASE SIGNUP SUCCESS:', credential.user.uid);
    } catch (error: any) {
      console.log('SIGNUP ERROR:', error.code, error.message);
      throw error;
    }
  };

  // Email/password login
  const signInUser = async (data: { email: string; password: string }): Promise<void> => {
    if (isExpoGo) {
      setIsLoggedIn(true);
      return;
    }

    try {
      const email = data.email?.trim();
      const password = data.password;
      if (!email || !password) {
        throw new Error('Email and password are required.');
      }
      await firebaseAuth.signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.log('SIGNIN ERROR:', error);
      throw error;
    }
  };

  // Google Sign-In
  const signInWithGoogle = async (): Promise<void> => {
    if (isExpoGo) {
      setIsLoggedIn(true);
      return;
    }

    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (response.type !== 'success') {
        throw new Error('Google Sign-In was cancelled.');
      }
      const idToken = response.data.idToken;
      if (!idToken) {
        throw new Error('Google ID token was not received.');
      }
      const credential = firebaseAuth.GoogleAuthProvider.credential(idToken);
      await firebaseAuth.signInWithCredential(auth, credential);
    } catch (error) {
      console.log('GOOGLE SIGNIN ERROR:', error);
      throw error;
    }
  };

  // Logout
  const clearUserSession = async (): Promise<void> => {
    if (isExpoGo) {
      setIsLoggedIn(false);
      setProfile(null);
      return;
    }

    try {
      if (auth?.currentUser) {
        const userRef = firebaseFirestore.doc(
          firebaseFirestore.collection(db, 'users'),
          auth.currentUser.uid
        );
        await firebaseFirestore.setDoc(
          userRef,
          { isOnline: false, lastSeen: firebaseFirestore.serverTimestamp() },
          { merge: true }
        );
      }
      await firebaseAuth.signOut(auth);
      try {
        await GoogleSignin.signOut();
      } catch {}
    } finally {
      setIsLoggedIn(false);
      setProfile(null);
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
        clearUserSession,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => useContext(UserContext);




// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithCredential, signInWithEmailAndPassword, signOut, updateProfile } from '@react-native-firebase/auth';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import React, { createContext, useContext, useEffect, useState } from 'react';
// import { Platform } from 'react-native';
// import { collection, doc, setDoc, serverTimestamp } from '@react-native-firebase/firestore';

// import { auth, db } from '@/constants/firebase';

// // Infer the phone confirmation type from Firebase.
// // type PhoneConfirmation = Awaited<ReturnType<typeof signInWithPhoneNumber>>;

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

//   signupStep1: (data: any) => Promise<void>;
//   completeProfile: (data: any) => Promise<void>;
//   signInUser: (data: { email: string; password: string }) => Promise<void>;
//   signInWithGoogle: () => Promise<void>;
//   // sendPhoneOTP: (phone: string) => Promise<PhoneConfirmation>;
//   // verifyPhoneOTP: (confirmation: PhoneConfirmation, code: string) => Promise<void>;
//   clearUserSession: () => Promise<void>;
// };

// const UserContext = createContext<UserType>({} as UserType);

// // Google Sign-In configuration
// GoogleSignin.configure({
//   webClientId: '566562290184-7ca6dv1stl21ms8lv7i5ehagldaqalkj.apps.googleusercontent.com',
//   iosClientId: '566562290184-2u5sf2388fk7mm1683dts9juurgvplnu.apps.googleusercontent.com',
// });

// export const UserProvider = ({ children }: { children: React.ReactNode }) => {
//   const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
//   const [profile, setProfile] = useState<UserProfile | null>(null);
//   const [users, setUsers] = useState<UserProfile[]>([]);

//   // Listen for Firebase login/logout changes
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(
//       auth,
//       async (firebaseUser) => {
//         try {
//           if (firebaseUser) {
//             const profileKey = `ROAM_PROFILE_${firebaseUser.uid}`;
//             const savedProfile = await AsyncStorage.getItem(profileKey);

//             const existingProfile: UserProfile = savedProfile
//               ? JSON.parse(savedProfile)
//               : initialProfile;

//             const updatedProfile: UserProfile = {
//               ...initialProfile,
//               ...existingProfile,
//               email: firebaseUser.email || existingProfile.email,
//               phone: firebaseUser.phoneNumber || existingProfile.phone,
//               name: firebaseUser.displayName || existingProfile.name,
//             };

//             setProfile(updatedProfile);

//             await AsyncStorage.setItem(
//               profileKey,
//               JSON.stringify(updatedProfile)
//             );

//             setIsLoggedIn(true);
//           } else {
//             setProfile(null);
//             setIsLoggedIn(false);
//           }
//         } catch (error) {
//           console.log('Authentication state error:', error);
//           setIsLoggedIn(!!firebaseUser);
//         }
//       }
//     );

//     const loadUsers = async () => {
//       try {
//         const savedUsers = await AsyncStorage.getItem('ROAM_USER');

//         if (savedUsers) {
//           setUsers(JSON.parse(savedUsers));
//         }
//       } catch (error) {
//         console.log('Error loading users:', error);
//       }
//     };

//     loadUsers();

//     return unsubscribe;
//   }, []);

//   // Save first signup step
//   const signupStep1 = async (data: any) => {
//     const { password, ...safeData } = data;

//     const newProfile: UserProfile = {
//       ...initialProfile,
//       ...safeData,
//     };

//     setProfile(newProfile);

//     await AsyncStorage.setItem(
//       'ROAM_SIGNUP_DRAFT',
//       JSON.stringify(newProfile)
//     );
//   };

//   // Complete signup

//   const completeProfile = async (data: any) => {
//     try {
//       const { password, ...safeData } = data;

//       if (!password || !data.email?.trim()) {
//         throw new Error('Email and password are required.');
//       }

//       const savedDraft = await AsyncStorage.getItem('ROAM_SIGNUP_DRAFT');
//       const draft = savedDraft ? JSON.parse(savedDraft) : {};

//       // Create user in Firebase
//       const credential = await createUserWithEmailAndPassword(
//         auth,
//         data.email.trim(),
//         password
//       );

//       // Update Firebase display name
//       if (data.name) {
//         await updateProfile(credential.user, {displayName: data.name});
//       }

//       // Save profile locally
//       const updatedProfile: UserProfile = {
//         ...initialProfile,
//         ...draft,
//         ...safeData,
//         email: credential.user.email || data.email,
//       };

//       const profileKey = `ROAM_PROFILE_${credential.user.uid}`;

//       await AsyncStorage.setItem(
//         profileKey,
//         JSON.stringify(updatedProfile)
//       );

//       await AsyncStorage.removeItem('ROAM_SIGNUP_DRAFT');

//       setProfile(updatedProfile);
//       setIsLoggedIn(true);

//       setUsers(prev => [...prev, updatedProfile]);

//       console.log('FIREBASE SIGNUP SUCCESS:', credential.user.uid);

//     } catch (error: any) {
//       console.log('SIGNUP ERROR:', error.code, error.message);
//       throw error;
//     }
//   };

//   // const completeProfile = async (data: any) => {
//   //   try {
//   //     const { password, ...safeData } = data;

//   //     const savedDraft = await AsyncStorage.getItem('ROAM_SIGNUP_DRAFT');
//   //     const draft = savedDraft ? JSON.parse(savedDraft) : {};

//   //     const credential = await createUserWithEmailAndPassword(
//   //       ,
//   //       data.email.trim(),
//   //       password
//   //     );

//   //     if (data.name) {
//   //       await updateProfile(credential.user, {
//   //         displayName: data.name,
//   //       });
//   //     }

//   //     const updatedProfile: UserProfile = {
//   //       ...initialProfile,
//   //       ...draft,
//   //       ...safeData,
//   //       email: credential.user.email || data.email,
//   //     };

//   //     const profileKey = `ROAM_PROFILE_${credential.user.uid}`;

//   //     await AsyncStorage.setItem(
//   //       profileKey,
//   //       JSON.stringify(updatedProfile)
//   //     );

//   //     await AsyncStorage.removeItem('ROAM_SIGNUP_DRAFT');

//   //     setProfile(updatedProfile);

//   //     console.log('SIGNUP SUCCESS:', credential.user.uid);

//   //   } catch (error: any) {
//   //     console.log('FIREBASE SIGNUP ERROR CODE:', error.code);
//   //     console.log('FIREBASE SIGNUP ERROR MESSAGE:', error.message);

//   //     throw error;
//   //   }
//   // };

//   // const completeProfile = async (data: any) => {
//   //   const { password, ...safeData } = data;

//   //   const savedDraft = await AsyncStorage.getItem('ROAM_SIGNUP_DRAFT');

//   //   const draft = savedDraft ? JSON.parse(savedDraft) : {};

//   //   const credential = await createUserWithEmailAndPassword(
//   //     auth,
//   //     data.email.trim(),
//   //     password
//   //   );

//   //   if (data.name) {
//   //     await updateProfile(credential.user, {
//   //       displayName: data.name,
//   //     });
//   //   }

//   //   const updatedProfile: UserProfile = {
//   //     ...initialProfile,
//   //     ...draft,
//   //     ...safeData,
//   //     email: credential.user.email || data.email,
//   //   };

//   //   const profileKey = `ROAM_PROFILE_${credential.user.uid}`;

//   //   await AsyncStorage.setItem(
//   //     profileKey,
//   //     JSON.stringify(updatedProfile)
//   //   );

//   //   await AsyncStorage.removeItem('ROAM_SIGNUP_DRAFT');

//   //   setProfile(updatedProfile);

//   //   const updatedUsers = [
//   //     ...users.filter(
//   //       user =>
//   //         user.email.toLowerCase() !==
//   //         updatedProfile.email.toLowerCase()
//   //     ),
//   //     updatedProfile,
//   //   ];

//   //   setUsers(updatedUsers);

//   //   await AsyncStorage.setItem(
//   //     'ROAM_USER',
//   //     JSON.stringify(updatedUsers)
//   //   );
//   // };

//   // Email/password login
//   const signInUser = async (data: { email: string; password: string }): Promise<void> => {
//     try {
//       const email = data.email.trim();

//       if (!email || !data.password) {
//         throw new Error('Please enter email and password.');
//       }

//       await signInWithEmailAndPassword(auth, email, data.password);

//       // console.log('LOGIN SUCCESS');
//     } catch (error: any) {
//       // console.log('FIREBASE LOGIN ERROR CODE:', error.code);
//       // console.log('FIREBASE LOGIN ERROR MESSAGE:', error.message);

//       throw error;
//     }
//   };

//   // const signInUser = async (data: {email: string; password: string}) => {
//   //   await signInWithEmailAndPassword(auth, data.email.trim(), data.password);
//   // };

//   // Google login
 
//   const signInWithGoogle = async () => {
//     try {
//       console.log('[GOOGLE] Sign-in started');

//       // Android-only check
//       if (Platform.OS === 'android') {
//         await GoogleSignin.hasPlayServices();
//       }

//       // console.log('[GOOGLE] Opening Google sign-in');

//       const response = await GoogleSignin.signIn();

//       // console.log('[GOOGLE] Response:', response.type);

//       if (response.type !== 'success') {
//         console.log('[GOOGLE] Sign-in cancelled');
//         return;
//       }

//       const { idToken, user } = response.data;

//       // console.log('[GOOGLE] Email:', user.email);
//       // console.log('[GOOGLE] ID token received:', !!idToken);

//       if (!idToken) {
//         throw new Error('Google ID token missing');
//       }

//       const credential = GoogleAuthProvider.credential(idToken);

//       console.log('[FIREBASE] Sending credential to Firebase');

//       const result = await signInWithCredential(auth, credential);

//       // console.log('[FIREBASE] Login successful');
//       // console.log('[FIREBASE] User:', result.user.email);

//     } catch (error: any) {
//       // console.log('[GOOGLE ERROR] Code:', error.code);
//       // console.log('[GOOGLE ERROR] Message:', error.message);

//       throw error;
//     }
//   };

//   // const signInWithGoogle = async () => {
//   //   try {
//   //     console.log('[GOOGLE] Starting Google Sign-In');

//   //     await GoogleSignin.hasPlayServices();
//   //     console.log('[GOOGLE] Play Services available');

//   //     const response = await GoogleSignin.signIn();

//   //     console.log('[GOOGLE] Response type:', response.type);

//   //     if (response.type !== 'success') {
//   //       console.log('[GOOGLE] Sign-In cancelled');
//   //       throw new Error('Google Sign-In was cancelled.');
//   //     }

//   //     const idToken = response.data.idToken;
//   //     const email = response.data.user.email;

//   //     console.log('[GOOGLE] Selected email:', email);
//   //     console.log('[GOOGLE] ID token received:', !!idToken);

//   //     if (!idToken) {
//   //       throw new Error('Google ID token was not received.');
//   //     }

//   //     const googleCredential =
//   //       GoogleAuthProvider.credential(idToken);

//   //     console.log('[FIREBASE] Signing in with Google credential');

//   //     const result = await signInWithCredential(
//   //       auth,
//   //       googleCredential
//   //     );

//   //     console.log('[FIREBASE] Google sign-in SUCCESS');
//   //     console.log('[FIREBASE] UID:', result.user.uid);
//   //     console.log('[FIREBASE] Email:', result.user.email);
//   //     console.log(
//   //       '[FIREBASE] Providers:',
//   //       result.user.providerData.map(p => p.providerId)
//   //     );

//   //   } catch (error: any) {
//   //     console.error('[GOOGLE LOGIN ERROR] Code:', error.code);
//   //     console.error('[GOOGLE LOGIN ERROR] Message:', error.message);
//   //     console.error('[GOOGLE LOGIN ERROR] Full error:', error);

//   //     throw error;
//   //   }
//   // };
//   // const signInWithGoogle = async () => {
//   //   await GoogleSignin.hasPlayServices();

//   //   const response = await GoogleSignin.signIn();

//   //   if (response.type !== 'success') {
//   //     throw new Error('Google Sign-In was cancelled.');
//   //   }

//   //   const idToken = response.data.idToken;

//   //   if (!idToken) {
//   //     throw new Error('Google ID token was not received.');
//   //   }

//   //   const googleCredential =
//   //     GoogleAuthProvider.credential(idToken);

//   //   await signInWithCredential(auth, googleCredential);
//   // };

//   // Send phone OTP
//   // const sendPhoneOTP = async (phone: string) => {
//   //   return signInWithPhoneNumber(auth, phone);
//   // };

//   // // Verify phone OTP
//   // const verifyPhoneOTP = async (
//   //   confirmation: PhoneConfirmation,
//   //   code: string
//   // ) => {
//   //   await confirmation.confirm(code);
//   // };

//   // Logout
  
//   const clearUserSession = async () => {
//     const uid = auth.currentUser?.uid;
//     if (uid) {
//       await setDoc(doc(collection(db, 'users'), uid), {
//         isOnline: false,
//         lastSeen: serverTimestamp(),
//       },
//         { merge: true }
//       );
//     };
//     await signOut(auth);

//     try {
//       await GoogleSignin.signOut();
//     } catch (error) {
//       console.log('Google sign out error:', error);
//     }
//   };

//   return (
//     <UserContext.Provider value={{ isLoggedIn, profile, users, signupStep1, completeProfile, signInUser, signInWithGoogle, clearUserSession }}>
//       {children}
//     </UserContext.Provider>
//   );
// };

// export const useUserContext = () => useContext(UserContext);






// // // import { usePersistedState } from '@/hooks';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import React, { createContext, useContext, useEffect, useState } from 'react'

// // const initialProfile = {
// //   name: '',
// //   email: '',
// //   country: '',
// //   city: '',
// //   phone: '',
// //   bio: '',
// //   profileImage: '',
// //   acceptedTerms: false,
// //   trips: [] as string[],
// //   interests: [] as string[],
// // };

// // export type UserProfile = typeof initialProfile;

// // type UserType = {
// //   isLoggedIn: boolean | null;
// //   profile: UserProfile | null;
// //   users: UserProfile[];
// //   signupStep1: (data: any) => void;
// //   completeProfile: (data: any) => void;
// //   signInUser: (data: { email: string }) => void;
// //   clearUserSession: () => void;
// // };

// // const UserContext = createContext<UserType>({} as UserType);       //Creating the Context Box

// // export const UserProvider = ({ children }: { children: React.ReactNode }) => {         // Provider Wrapper      {object destructuring}:{React's built-in type for anything valid you can render inside JSX}
// //   const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
// //   const [profile, setProfile] = useState<UserProfile | null>(null);
// //   const [users, setUsers] = useState<UserProfile[]>([]);

// //   // const [isLoggedIn, setIsLoggedIn] = usePersistedState<boolean>('ROAM_LOGGED_IN',false);
// //   // const [profile, setProfile] = usePersistedState('ROAM_PROFILE',initialProfile);
// //   // const [users, setUsers] = usePersistedState<any[]>('ROAM_USER',[]);


// //   useEffect(() => {
// //     const loadUserData = async () => {
// //       try {
// //         const enteries = await AsyncStorage.multiGet(['ROAM_LOGGED_IN', 'ROAM_PROFILE', 'ROAM_USER']);    //method for read memory
// //         const data = Object.fromEntries(enteries);

// //         setProfile(data.ROAM_PROFILE ? JSON.parse(data.ROAM_PROFILE) : null);
// //         setUsers(data.ROAM_USER ? JSON.parse(data.ROAM_USER) : []);
// //         setIsLoggedIn(data.ROAM_LOGGED_IN ? JSON.parse(data.ROAM_LOGGED_IN) : false);
// //       } catch (error) {
// //         console.log('Error loading user data:', error);
// //         setIsLoggedIn(false);
// //       }
// //     };
// //     loadUserData();
// //   }, []);


// // //Creating a New User
// //   const signupStep1 = async (data: any) => {
// //     const newProfile = { ...initialProfile, ...data };       // object spread
// //     const updatedUsers = [...users, newProfile];             // array spread

// //     setProfile(newProfile);
// //     setUsers(updatedUsers);
// //     setIsLoggedIn(true);

// //     await AsyncStorage.multiSet([
// //       ['ROAM_PROFILE', JSON.stringify(newProfile)],
// //       ['ROAM_USER', JSON.stringify(updatedUsers)],
// //       ['ROAM_LOGGED_IN', JSON.stringify(true)],
// //     ]);
// //   };


// //   //updating an existing user
// //   const completeProfile = async (data: any) => {
// //     const updatedProfile = { ...(profile ?? initialProfile), ...data };
// //     const updatedUsers = users.map((u) =>
// //       u.email.toLowerCase() === updatedProfile.email.toLowerCase() ? updatedProfile : u
// //     );

// //     setProfile(updatedProfile);
// //     setUsers(updatedUsers);
// //     setIsLoggedIn(true);

// //     await AsyncStorage.multiSet([
// //       ['ROAM_PROFILE', JSON.stringify(updatedProfile)],
// //       ['ROAM_USER', JSON.stringify(updatedUsers)],
// //       ['ROAM_LOGGED_IN', JSON.stringify(true)],
// //     ]);
// //   };


// //   // finding and logging in a user
// //   const signInUser = async (data: { email: string }) => {
// //     const matchedUser = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
// //     const activeProfile = matchedUser ?? {
// //       ...initialProfile,
// //       email: data.email,
// //       name: 'User',
// //     };

// //     setProfile(activeProfile);
// //     setIsLoggedIn(true);

// //     //Saving Multiple Keys Together (method)
// //     await AsyncStorage.multiSet([
// //       ['ROAM_PROFILE', JSON.stringify(activeProfile)],
// //       ['ROAM_LOGGED_IN', JSON.stringify(true)],
// //     ]);
// //   };

// //   const clearUserSession = async () => {
// //     setIsLoggedIn(false);
// //     setProfile(null);

// //     await AsyncStorage.multiSet([
// //       ['ROAM_LOGGED_IN', JSON.stringify(false)],
// //       ['ROAM_PROFILE', JSON.stringify(null)],
// //     ]);
// //   };

// //   // const signupStep1 = (data: any) => {
// //   //   setProfile(data);
// //   //   setUsers((prev) => [...prev, data]);
// //   //   setIsLoggedIn(true);
// //   // };

// //   // const completeProfile = (data: any) => {
// //   //   setProfile(data);
// //   //   setUsers((prev) => [...prev, data]);
// //   //   setIsLoggedIn(true);
// //   // };

// //   // const signInUser = (data: {email: string}) => {
// //   //   const matchedUser = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
// //   //   if(matchedUser) {
// //   //     setProfile(matchedUser);
// //   //   } else {
// //   //     setProfile({...initialProfile, email: data.email, name: 'User'});
// //   //   }
// //   //   setIsLoggedIn(true);
// //   //  };

// //   // const clearUserSession = () => { setIsLoggedIn(false); };

// //   return (         //Broadcasting & Reading Data   pass(Context Broadcasts Data to All Screens)
// //     <UserContext.Provider value={{ isLoggedIn, profile, users, signupStep1, completeProfile, signInUser, clearUserSession }}>
// //       {children}
// //     </UserContext.Provider>
// //   )
// // };

// // export const useUserContext = () => useContext(UserContext);