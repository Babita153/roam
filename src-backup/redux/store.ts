import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';

import userReducer from './userSlice';
import cartReducer from './cartSlice';
import orderReducer from './orderSlice';
import wishlistReducer from './wishlistSlice';
import galleryReducer from './gallerySlice';
import JourneyReducer from './journeySlice';

const userPersistConfig = {
  key: 'user',
  storage: AsyncStorage,
};

const cartPersistConfig ={
  key:'cart',
  storage: AsyncStorage,
};

const wishlistPersistConfig = {
  key:'wishlist',
  storage: AsyncStorage,
};

const galleryPersistConfig ={
  key:'gallery',
  storage: AsyncStorage,
};

const journeyPersistConfig ={
  key:'journey',
  storage: AsyncStorage,
};

const orderPersistConfig ={
  key:'order',
  storage: AsyncStorage,
};


const rootReducer = combineReducers({
  user: persistReducer(userPersistConfig, userReducer),
  cart: persistReducer(cartPersistConfig, cartReducer),
  order: persistReducer(orderPersistConfig, orderReducer),
  wishlist: persistReducer(wishlistPersistConfig, wishlistReducer),
  gallery: persistReducer(galleryPersistConfig, galleryReducer),
  journey: persistReducer(journeyPersistConfig, JourneyReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
