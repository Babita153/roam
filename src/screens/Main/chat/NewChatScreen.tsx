import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { isExpoGo, MOCK_EXPO_USER } from '@/constants/expoGo';
// import { collection, getDocs } from '@react-native-firebase/firestore';
// import { useNavigation } from '@react-navigation/native';

import { useNavigation } from '@react-navigation/native';

import { createChat } from '@/services';
import { BackButton } from '@/components';
import { auth, db } from '@/constants/firebase';


let firebaseFirestore: any = null;
if (!isExpoGo) {
  firebaseFirestore = require('@react-native-firebase/firestore');
}

const NewChatScreen = () => {
  const navigation = useNavigation<any>();
  //   const currentUserId = auth.currentUser?.uid;
  const currentUserId = isExpoGo ? 'expo-test-user-123' : auth?.currentUser?.uid;

  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Get registered users from Firestore (or mock users in Expo Go)
  useEffect(() => {

    if (isExpoGo) {
      setUsers([
        { id: 'mock-user-1', name: 'Aarav Sharma', email: 'aarav@roam.app' },
        { id: 'mock-user-2', name: 'Priya Verma', email: 'priya@roam.app' },
      ]);
      setLoading(false);
      return;
    }


    const fetchUsers = async () => {
      try {
        const { collection, getDocs } = firebaseFirestore;
        const snapshot = await getDocs(collection(db, 'users'));

        const userList = snapshot.docs
          .map((item: any) => ({ id: item.id, ...item.data() }))
          .filter((user: any) => user.id !== currentUserId);

        setUsers(userList);
      } catch (error) {
        console.log('Fetch users error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [currentUserId]);


  // Open chat with selected user
  const handleUserPress = async (user: any) => {

    if (isExpoGo) {
      navigation.navigate('Chat', {
        chatId: `mock-chat-${user.id}`,
        otherUserId: user.id,
        otherUserName: user.name || 'User',
      });
      return;
    }


    try {
      const chatId = await createChat(user.id, user.name || 'User');
      navigation.navigate('Chat', {
        chatId,
        otherUserId: user.id,
        otherUserName: user.name || 'User',
      });
    } catch (error) {
      console.log('Create chat error:', error);
    }
  };

  const render = ({ item }: { item: any }) => {
    return (
      <TouchableOpacity style={styles.userItem} onPress={() => handleUserPress(item)}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{(item.name || 'U').charAt(0).toUpperCase()}</Text>
        </View>

        <View>
          <Text style={styles.name}>{item.name || 'User'}</Text>
          <Text style={styles.email}>{item.email || ''}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} showText={false} />
        <Text style={styles.heading}>New Chat</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2878D0" />
      ) : (
        <FlatList
          data={users}
          keyExtractor={item => item.id}
          renderItem={render}
          ListEmptyComponent={<Text style={styles.empty}>No registered users found.</Text>}
        />
      )}
    </View>
  );
};

export default NewChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 60,
    padding: 18,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DCEBFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2878D0',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  email: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
  },
});




