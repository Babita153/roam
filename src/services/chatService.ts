import { isExpoGo } from '@/constants/expoGo';

import { auth, db } from '@/constants/firebase';

let firebaseFirestore: any = null;
if (!isExpoGo) {
  firebaseFirestore = require('@react-native-firebase/firestore');
}

const MOCK_USER_ID = 'expo-test-user-123';

// Get logged-in user
const getCurrentUser = () => {
  if (isExpoGo) {
    return { uid: MOCK_USER_ID, displayName: 'Test Traveler' };
  }
  const user = auth?.currentUser;
  if (!user) {
    throw new Error('Please login first');
  }
  return user;
};

// Generate unique chat ID
export const getChatId = (uid1: string, uid2: string) => {
  return [uid1, uid2].sort().join('_');
};

// Create or find chat
export const createChat = async (otherUserId: string, otherUserName: string) => {
  const currentUser = getCurrentUser();
  if (!otherUserId || otherUserId === currentUser.uid) {
    throw new Error('Invalid receiver');
  }

  const chatId = getChatId(currentUser.uid, otherUserId);
  if (isExpoGo) return chatId;

  const { doc, getDoc, setDoc, serverTimestamp } = firebaseFirestore;
  const participants = [currentUser.uid, otherUserId].sort();
  const chatRef = doc(db, 'chats', chatId);
  const chatSnapshot = await getDoc(chatRef);

  if (!chatSnapshot.exists()) {
    await setDoc(chatRef, {
      participants,
      participantNames: {
        [currentUser.uid]: currentUser.displayName || 'User',
        [otherUserId]: otherUserName,
      },
      lastMessage: '',
      lastMessageSenderId: '',
      updatedAt: serverTimestamp(),
    });
  } else {
    await setDoc(
      chatRef,
      {
        participantNames: {
          [currentUser.uid]: currentUser.displayName || 'User',
          [otherUserId]: otherUserName,
        },
      },
      { merge: true }
    );
  }
  return chatId;
};

// Send a message
export const sendMessage = async (chatId: string, receiverId: string, messageText: string) => {
  if (isExpoGo) return;

  const { collection, doc, getDoc, serverTimestamp, writeBatch } = firebaseFirestore;
  const currentUser = getCurrentUser();
  const text = messageText.trim();
  if (!text) return;

  const chatRef = doc(db, 'chats', chatId);
  const chatSnapshot = await getDoc(doc(db, 'chats', chatId));

  if (!chatSnapshot.exists()) {
    throw new Error('Chat does not exist');
  }

  const chatData = chatSnapshot.data();
  if (!chatData?.participants?.includes(currentUser.uid) || !chatData?.participants?.includes(receiverId)) {
    throw new Error('You are not a participant in this chat');
  }

  const messageRef = doc(collection(db, 'chats', chatId, 'messages'));
  const batch = writeBatch(db);

  batch.set(messageRef, {
    text: text,
    senderId: currentUser.uid,
    receiverId: receiverId,
    timestamp: serverTimestamp(),
  });

  batch.update(chatRef, {
    lastMessage: text,
    lastMessageSenderId: currentUser.uid,
    updatedAt: serverTimestamp(),
  });

  await batch.commit();
};

// Listen to chat list
export const listenToChats = (callback: (chats: any[]) => void, onError: (error: Error) => void) => {
  if (isExpoGo) {
    callback([
      {
        id: 'expo-test-user-123_mock-user-1',
        participants: [MOCK_USER_ID, 'mock-user-1'],
        participantNames: {
          [MOCK_USER_ID]: 'Test Traveler',
          'mock-user-1': 'Aarav Sharma',
        },
        lastMessage: 'Hey! Testing Chat & Voice in Expo Go.',
        lastMessageSenderId: 'mock-user-1',
        updatedAt: { toDate: () => new Date() },
      },
    ]);
    return () => {};
  }

  const { collection, query, where, orderBy, onSnapshot } = firebaseFirestore;
  const currentUser = getCurrentUser();

  const chatsQuery = query(
    collection(db, 'chats'),
    where('participants', 'array-contains', currentUser.uid),
    orderBy('updatedAt', 'desc')
  );

  return onSnapshot(
    chatsQuery,
    (snapshot: any) => {
      const chats = snapshot.docs.map((item: any) => ({
        id: item.id,
        ...item.data(),
      }));
      callback(chats);
    },
    (error: any) => {
      onError(error);
    }
  );
};

// Listen to latest 20 messages
export const listenToMessages = (
  chatId: string,
  callback: (messages: any[], oldestDocument: any, hasInitialPage: boolean) => void,
  onError: (error: Error) => void
) => {
  if (isExpoGo) {
    callback(
      [
        {
          id: 'msg-1',
          text: 'Hey! Testing Chat & Voice in Expo Go.',
          senderId: 'mock-user-1',
          timestamp: { toDate: () => new Date(Date.now() - 60000) },
        },
      ],
      null,
      false
    );
    return () => {};
  }

  const { collection, query, orderBy, limitToLast, onSnapshot } = firebaseFirestore;
  const messagesRef = collection(db, 'chats', chatId, 'messages');

  const messagesQuery = query(
    messagesRef,
    orderBy('timestamp', 'asc'),
    limitToLast(20)
  );

  return onSnapshot(
    messagesQuery,
    (snapshot: any) => {
      const messages = snapshot.docs.map((item: any) => ({ id: item.id, ...item.data() }));
      callback(
        messages,
        snapshot.docs[0] || null,
        snapshot.docs.length === 20
      );
    },
    (error: any) => {
      onError(error);
    }
  );
};

// Load older messages
export const getOlderMessages = async (chatId: string, oldestDocument: any) => {
  if (isExpoGo || !oldestDocument) {
    return { messages: [], oldestDocument: null };
  }

  const { collection, query, orderBy, endBefore, limitToLast, getDocs } = firebaseFirestore;
  const messagesRef = collection(db, 'chats', chatId, 'messages');

  const olderQuery = query(
    messagesRef,
    orderBy('timestamp', 'asc'),
    endBefore(oldestDocument),
    limitToLast(20)
  );

  const snapshot = await getDocs(olderQuery);

  return {
    messages: snapshot.docs.map((item: any) => ({ id: item.id, ...item.data() })),
    oldestDocument: snapshot.docs[0] || null,
  };
};



// import { auth, db } from '@/constants/firebase';
// import { collection, doc, getDoc, setDoc, query, where, orderBy, onSnapshot, serverTimestamp, writeBatch, limitToLast, endBefore, getDocs } from '@react-native-firebase/firestore';

// // Get logged-in user
// const getCurrentUser = () => {
//   const user = auth.currentUser;
//   if (!user) {
//     throw new Error('Please login first');
//   }
//   return user;
// };

// // Generate unique chat ID
// export const getChatId = (uid1: string, uid2: string) => {
//   return [uid1, uid2].sort().join('_');           // Sort both UIDs to generate the same ID for both users
// };

// // Create or find chat
// export const createChat = async (otherUserId: string, otherUserName: string) => {
//   const currentUser = getCurrentUser();
//   if (!otherUserId || otherUserId === currentUser.uid) {       // Check receiver
//     throw new Error('Invalid receiver');
//   }
//   const participants = [currentUser.uid, otherUserId].sort();             // Get both users' IDs
//   const chatId = getChatId(currentUser.uid, otherUserId);                 // Generate chat ID
//   const chatRef = doc(db, 'chats', chatId);             // Get chat document
//   const chatSnapshot = await getDoc(chatRef);           // Check whether chat already exists

//   if (!chatSnapshot.exists()) {
//     await setDoc(chatRef, {             // Create new chat
//       participants,
//       participantNames: {
//         [currentUser.uid]: currentUser.displayName || 'User',
//         [otherUserId]: otherUserName,
//       },
//       lastMessage: '',
//       lastMessageSenderId: '',
//       updatedAt: serverTimestamp(),
//     });
//   } else {
//     await setDoc(
//       chatRef,
//       {
//         participantNames: {
//           [currentUser.uid]: currentUser.displayName || 'User',
//           [otherUserId]: otherUserName,
//         }
//       },
//       { merge: true }
//     );
//   }
//   return chatId;

// };


// // Send a message
// export const sendMessage = async (chatId: string, receiverId: string, messageText: string) => {
//   const currentUser = getCurrentUser();
//   const text = messageText.trim();          // Remove extra spaces
//   if (!text) return;                // Do not send empty messages
//   const chatRef = doc(db, 'chats', chatId);            // Get chat document
//   const chatSnapshot = await getDoc(doc(db, 'chats', chatId));
 
//   if (!chatSnapshot.exists()) {                // Check chat exists
//     throw new Error('Chat does not exist');
//   }

//   const chatData = chatSnapshot.data();          //check participants
//   if ( !chatData?.participants?.includes(currentUser.uid) || !chatData?.participants?.includes(receiverId)) {
//     throw new Error('You are not a participant in this chat');
//   }

//   const messageRef = doc(collection(db, 'chats', chatId, 'messages'));              // Create new message document
//   const batch = writeBatch(db);                 // Perform both database updates together

//   // Save message
//   batch.set(messageRef, {
//     text: text,
//     senderId: currentUser.uid,
//     receiverId: receiverId,
//     timestamp: serverTimestamp(),
//   });

//   // Update chat's last message
//   batch.update(chatRef, {
//     lastMessage: text,
//     lastMessageSenderId: currentUser.uid,
//     updatedAt: serverTimestamp(),
//   });

//   await batch.commit();            // Save both operations

// };


// // Listen to chat list
// export const listenToChats = (callback: (chats: any[]) => void, onError: (error: Error) => void) => {
//   const currentUser = getCurrentUser();

//   const chatsQuery = query(         //create query
//     collection(db, 'chats'),
//     where('participants', 'array-contains', currentUser.uid),
//     orderBy('updatedAt', 'desc')
//   );

//   // Listen for changes
//   return onSnapshot(
//     chatsQuery,
//     snapshot => {      
//       const chats = snapshot.docs.map(item => ({     //convert data into array
//         id: item.id,
//         ...item.data(),
//       }));

//       // console.log('USER B RECEIVED MESSAGES:', chats);
//       callback(chats);       //send data to screen
//     },
//     error => {onError(error)}
//   );
// };


// // Listen to latest 20 messages
// export const listenToMessages = (
//   chatId: string,
//   callback: ( messages: any[], oldestDocument: any, hasInitialPage: boolean) => void,
//   onError: (error: Error) => void
// ) => {
//   const messagesRef = collection(db, 'chats', chatId, 'messages');               // Get messages collection

//   const messagesQuery = query(          //create message query
//     messagesRef,
//     orderBy('timestamp', 'asc'),        //sort oldest to newest
//     limitToLast(20)
//   );

//   // Listen receive for messages
//   return onSnapshot(
//     messagesQuery,
//     snapshot => {      //automatically updates receiver's screen
//       const messages = snapshot.docs.map(item => ({id: item.id,...item.data()}));
//       callback(            //return 3 values
//         messages,
//         snapshot.docs[0] || null,
//         snapshot.docs.length === 20
//       );
//     },
//     error => {onError(error);}
//   );
// };


// // Load older messages
// export const getOlderMessages = async (chatId: string, oldestDocument: any) => {
//   if (!oldestDocument) {
//     return { messages: [],oldestDocument: null};
//   }
//   const messagesRef = collection(db, 'chats', chatId, 'messages');     // Get messages collection

//   const olderQuery = query(
//     messagesRef,
//     orderBy('timestamp', 'asc'),
//     endBefore(oldestDocument),
//     limitToLast(20)
//   );

//   const snapshot = await getDocs(olderQuery);           // Fetch older messages once

//   // Return older messages
//   return {
//     messages: snapshot.docs.map(item => ({id: item.id,...item.data()})),
//     oldestDocument: snapshot.docs[0] || null,
//   };
// };

















// // // Listen to latest 20 messages
// // export const listenToMessages = (
// //   chatId: string,
// //   callback: (
// //     messages: any[],
// //     oldestDocument: any,
// //     hasInitialPage: boolean
// //   ) => void,
// //   onError: (error: Error) => void
// // ) => {
// //   const messagesRef = collection(db,'chats',chatId,'messages');

// //   const messagesQuery = query(
// //     messagesRef,
// //     orderBy('timestamp', 'asc'),
// //     limitToLast(20)
// //   );

// //   return onSnapshot(
// //   messagesQuery,
// //   snapshot => {
// //     console.log('FIRESTORE CHAT ID:', chatId);
// //     console.log('FIRESTORE MESSAGE COUNT:', snapshot.size);
// //     console.log('FIRESTORE MESSAGE DATA:', snapshot.docs.map(item => ({
// //       id: item.id,
// //       ...item.data(),
// //     })));

// //     const messages = snapshot.docs.map(item => ({
// //       id: item.id,
// //       ...item.data(),
// //     }));

// //     callback(
// //       messages,
// //       snapshot.docs[0] || null,
// //       snapshot.docs.length === 20
// //     );
// //   },
// //   error => {
// //     console.log('FIRESTORE MESSAGE ERROR:', error);
// //     onError(error);
// //   }
// // );

// //   // return onSnapshot(
// //   //   messagesQuery,
// //   //   snapshot => {
// //   //     const messages = snapshot.docs.map(item => ({
// //   //       id: item.id,
// //   //       ...item.data(),
// //   //     }));

// //   //     callback(
// //   //       messages,
// //   //       snapshot.docs[0] || null,
// //   //       snapshot.docs.length === 20
// //   //     );
// //   //   },
// //   //   error => onError(error)
// //   // );
// // };

// // // Load older messages using Firestore document cursor
// // export const getOlderMessages = async (chatId: string,oldestDocument: any) => {
// //   if (!oldestDocument) {
// //     return {
// //       messages: [],
// //       oldestDocument: null,
// //     };
// //   }

// //   const messagesRef = collection(db,'chats',chatId,'messages');

// //   const olderQuery = query(
// //     messagesRef,
// //     orderBy('timestamp', 'asc'),
// //     endBefore(oldestDocument),
// //     limitToLast(20)
// //   );

// //   const snapshot = await getDocs(olderQuery);

// //   return {
// //     messages: snapshot.docs.map(item => ({
// //       id: item.id,
// //       ...item.data(),
// //     })),
// //     oldestDocument: snapshot.docs[0] || null,
// //   };
// // };
