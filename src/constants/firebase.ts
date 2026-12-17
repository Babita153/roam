import { isExpoGo } from '@/constants/expoGo';

let auth: any = null;
let db: any = null;

if (!isExpoGo) {
  const { getAuth } = require('@react-native-firebase/auth');
  const { getFirestore } = require('@react-native-firebase/firestore');

  auth = getAuth();
  db = getFirestore();
}

export { auth, db };


// import { getAuth } from '@react-native-firebase/auth';
// import { getFirestore } from '@react-native-firebase/firestore';

// export const auth = getAuth();
// export const db = getFirestore();