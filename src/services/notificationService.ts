import { isExpoGo } from '@/constants/expoGo';

import { db } from '@/constants/firebase';


let firebaseFirestore: any = null;
let notificationsCollection: any = null;

if (!isExpoGo) {
  firebaseFirestore = require('@react-native-firebase/firestore');
  notificationsCollection = firebaseFirestore.collection(db, 'notifications');
}

// Notification data structure
export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  timestamp: any;
}

// Get all notifications in real time
export const subscribeToNotifications = (
  callback: (notifications: NotificationItem[]) => void,
  onError?: (error: Error) => void,
) => {
  if (isExpoGo) {
    callback([]);
    return () => {};
  }

  const { query, orderBy, onSnapshot } = firebaseFirestore;
  const q = query(
    notificationsCollection,
    orderBy('timestamp', 'desc'),
  );

  return onSnapshot(
    q,
    (snapshot: any) => {
      const notifications = snapshot.docs.map((document: any) => ({
        id: document.id,
        ...document.data(),
      })) as NotificationItem[];

      callback(notifications);
    },
    (error: any) => {
      console.log('Notification error:', error);
      onError?.(error);
    },
  );
};

// Mark one notification as read
export const markNotificationAsRead = async (notificationId: string) => {
  if (isExpoGo) return;
  const { doc, updateDoc } = firebaseFirestore;
  const notificationRef = doc(db, 'notifications', notificationId);
  await updateDoc(notificationRef, { isRead: true });
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async () => {
  if (isExpoGo) return;
  const { query, where, getDocs, writeBatch } = firebaseFirestore;
  const q = query(notificationsCollection, where('isRead', '==', false));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return;
  const batch = writeBatch(db);
  snapshot.docs.forEach((document: any) => {
    batch.update(document.ref, { isRead: true });
  });

  await batch.commit();
};

// Delete one notification
export const deleteNotification = async (notificationId: string) => {
  if (isExpoGo) return;
  const { doc, deleteDoc } = firebaseFirestore;
  const notificationRef = doc(db, 'notifications', notificationId);
  await deleteDoc(notificationRef);
};



// import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, getDocs, where, writeBatch } from '@react-native-firebase/firestore';

// import { db } from '@/constants/firebase';

// // Collection reference
// const notificationsCollection = collection(db,'notifications');

// // Notification data structure
// export interface NotificationItem {
//   id: string;
//   title: string;
//   message: string;
//   type: string;
//   isRead: boolean;
//   timestamp: any;
// }

// // Get all notifications in real time
// export const subscribeToNotifications = (
//   callback: (notifications: NotificationItem[]) => void,
//   onError?: (error: Error) => void,
// ) => {
//   const q = query(
//     notificationsCollection,
//     orderBy('timestamp', 'desc'),
//   );

//   return onSnapshot(
//     q,
//     snapshot => {
//       const notifications = snapshot.docs.map(document => ({
//         id: document.id,
//         ...document.data(),
//       })) as NotificationItem[];

//       callback(notifications);
//     },
//     error => {
//       console.log('Notification error:', error);
//       onError?.(error);
//     },
//   );
// };

// // Mark one notification as read
// export const markNotificationAsRead = async (notificationId: string) => {
//   const notificationRef = doc(db,'notifications',notificationId);
//   await updateDoc(notificationRef, {isRead: true});
// };

// // Mark all notifications as read
// export const markAllNotificationsAsRead = async () => {
//   const q = query(notificationsCollection, where('isRead', '==', false));
//   const snapshot = await getDocs(q);
//   if (snapshot.empty) return;
//   const batch = writeBatch(db);
//   snapshot.docs.forEach(document => {
//     batch.update(document.ref, {isRead: true});
//   });

//   await batch.commit();
// };

// // Delete one notification
// export const deleteNotification = async (notificationId: string) => {
//   const notificationRef = doc(db,'notifications',notificationId);
//   await deleteDoc(notificationRef);
// };
