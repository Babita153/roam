// import { usePersistedState } from '@/hooks';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react'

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
  signupStep1: (data: any) => void;
  completeProfile: (data: any) => void;
  signInUser: (data: { email: string }) => void;
  clearUserSession: () => void;
};

const UserContext = createContext<UserType>({} as UserType);       //Creating the Context Box

export const UserProvider = ({ children }: { children: React.ReactNode }) => {         // Provider Wrapper      {object destructuring}:{React's built-in type for anything valid you can render inside JSX}
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);

  // const [isLoggedIn, setIsLoggedIn] = usePersistedState<boolean>('ROAM_LOGGED_IN',false);
  // const [profile, setProfile] = usePersistedState('ROAM_PROFILE',initialProfile);
  // const [users, setUsers] = usePersistedState<any[]>('ROAM_USER',[]);


  useEffect(() => {
    const loadUserData = async () => {
      try {
        const enteries = await AsyncStorage.multiGet(['ROAM_LOGGED_IN', 'ROAM_PROFILE', 'ROAM_USER']);    //method for read memory
        const data = Object.fromEntries(enteries);

        setProfile(data.ROAM_PROFILE ? JSON.parse(data.ROAM_PROFILE) : null);
        setUsers(data.ROAM_USER ? JSON.parse(data.ROAM_USER) : []);
        setIsLoggedIn(data.ROAM_LOGGED_IN ? JSON.parse(data.ROAM_LOGGED_IN) : false);
      } catch (error) {
        console.log('Error loading user data:', error);
        setIsLoggedIn(false);
      }
    };
    loadUserData();
  }, []);


//Creating a New User
  const signupStep1 = async (data: any) => {
    const newProfile = { ...initialProfile, ...data };       // object spread
    const updatedUsers = [...users, newProfile];             // array spread

    setProfile(newProfile);
    setUsers(updatedUsers);
    setIsLoggedIn(true);

    await AsyncStorage.multiSet([
      ['ROAM_PROFILE', JSON.stringify(newProfile)],
      ['ROAM_USER', JSON.stringify(updatedUsers)],
      ['ROAM_LOGGED_IN', JSON.stringify(true)],
    ]);
  };


  //updating an existing user
  const completeProfile = async (data: any) => {
    const updatedProfile = { ...(profile ?? initialProfile), ...data };
    const updatedUsers = users.map((u) =>
      u.email.toLowerCase() === updatedProfile.email.toLowerCase() ? updatedProfile : u
    );

    setProfile(updatedProfile);
    setUsers(updatedUsers);
    setIsLoggedIn(true);

    await AsyncStorage.multiSet([
      ['ROAM_PROFILE', JSON.stringify(updatedProfile)],
      ['ROAM_USER', JSON.stringify(updatedUsers)],
      ['ROAM_LOGGED_IN', JSON.stringify(true)],
    ]);
  };


  // finding and logging in a user
  const signInUser = async (data: { email: string }) => {
    const matchedUser = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
    const activeProfile = matchedUser ?? {
      ...initialProfile,
      email: data.email,
      name: 'User',
    };

    setProfile(activeProfile);
    setIsLoggedIn(true);

    //Saving Multiple Keys Together (method)
    await AsyncStorage.multiSet([ 
      ['ROAM_PROFILE', JSON.stringify(activeProfile)],
      ['ROAM_LOGGED_IN', JSON.stringify(true)],
    ]);
  };

  const clearUserSession = async () => {
    setIsLoggedIn(false);
    setProfile(null);

    await AsyncStorage.multiSet([
      ['ROAM_LOGGED_IN', JSON.stringify(false)],
      ['ROAM_PROFILE', JSON.stringify(null)],
    ]);
  };

  // const signupStep1 = (data: any) => {
  //   setProfile(data);
  //   setUsers((prev) => [...prev, data]);
  //   setIsLoggedIn(true);
  // };

  // const completeProfile = (data: any) => {
  //   setProfile(data);
  //   setUsers((prev) => [...prev, data]);
  //   setIsLoggedIn(true);
  // };

  // const signInUser = (data: {email: string}) => {
  //   const matchedUser = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
  //   if(matchedUser) {
  //     setProfile(matchedUser);
  //   } else {
  //     setProfile({...initialProfile, email: data.email, name: 'User'});
  //   }
  //   setIsLoggedIn(true);
  //  };

  // const clearUserSession = () => { setIsLoggedIn(false); };

  return (         //Broadcasting & Reading Data   pass(Context Broadcasts Data to All Screens)
    <UserContext.Provider value={{ isLoggedIn, profile, users, signupStep1, completeProfile, signInUser, clearUserSession }}>
      {children}
    </UserContext.Provider>
  )
};

export const useUserContext = () => useContext(UserContext);