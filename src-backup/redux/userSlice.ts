import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: false,
  profile: {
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
  },
  users: [] as any[], // Acts as a local database to store multiple accounts
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    signupStep1: (state, action: PayloadAction<any>) => {
      state.profile = action.payload;
      state.users.push(state.profile);
      state.isLoggedIn = true;
    },

    completeProfile: (state, action: PayloadAction<any>) => {
      state.profile = action.payload;
      state.users.push(action.payload);
      state.isLoggedIn = true;
    },

    signInUser: (state, action: PayloadAction<{ email: string }>) => {
      const matchedUser = state.users.find(
        (u: any) => u.email.toLowerCase() === action.payload.email.toLowerCase()
      );

      if (matchedUser) {
        state.profile = matchedUser; // Restore the saved account data
      } else {
        state.profile = { ...initialState.profile, email: action.payload.email, name: 'User' };
      }
      state.isLoggedIn = true;
    },
    
    clearUserSession: (state) => {
      state.isLoggedIn = false;
    }
  },
});

export const { signupStep1, completeProfile, signInUser, clearUserSession } = userSlice.actions;
export default userSlice.reducer;
