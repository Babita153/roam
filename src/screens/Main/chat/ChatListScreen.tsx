import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { isExpoGo } from '@/constants/expoGo';
// import { getAuth } from '@react-native-firebase/auth';

import { useNavigation } from '@react-navigation/native';

import { BackButton } from '@/components';
import { auth } from '@/constants/firebase';
import { useChat } from '@/hooks';

const ChatListScreen = () => {
  const navigation = useNavigation<any>();
  const currentUserId = isExpoGo ? 'expo-test-user-123' : auth?.currentUser?.uid;
  //   const currentUserId = getAuth().currentUser?.uid;
  const { chats, loading, error } = useChat();

  const openChat = (chat: any) => {
    const otherUserId = chat.participants?.find((id: string) => id !== currentUserId);

    if (!otherUserId) {
      console.log('Other participant not found:', chat);
      return;
    }
    //     if (!otherUserId) return;
    //     const otherUserName = chat.participantNames?.[otherUserId] || 'User';

    navigation.navigate('Chat', {
      chatId: chat.id,
      otherUserId,
      otherUserName: chat.participantNames?.[otherUserId] || 'User',
    });
    //     navigation.navigate('Chat', {chatId: chat.id,otherUserId,otherUserName,});
  };

  const formatTime = (timestamp: any) => {
    if (!timestamp?.toDate) return '';
    const date = timestamp.toDate();
    //     const today = new Date();

    if (date.toDateString() === new Date().toDateString()) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    }

    return date.toLocaleDateString([], {
      day: '2-digit',
      month: 'short',
    });
  };

  const render = ({ item }: { item: any }) => {
    const otherUserId = item.participants?.find((id: string) => id !== currentUserId);
    const name = item.participantNames?.[otherUserId] || 'User';
    return (
      <TouchableOpacity style={styles.chatItem} onPress={() => openChat(item)}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
        </View>

        <View style={styles.details}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage || 'Start a conversation'}</Text>
        </View>

        <Text style={styles.time}>{formatTime(item.updatedAt)}</Text>
      </TouchableOpacity>
    );
  }

  const empty = (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>No conversations yet</Text>
      <Text style={styles.info}>Start a new conversation with someone!</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: "row", gap: 10 }}>
          {/* <BackButton onPress={() => navigation.goBack()} /> */}
          <BackButton
            showText={false}
            onPress={() => navigation.reset({
              index: 0,
              routes: [{
                name: 'BottomTabNavigator',
                params: { screen: 'Profile' },
              }],
            })} />
          <Text style={styles.heading}>Messages</Text>
        </View>

        <TouchableOpacity style={styles.newButton} onPress={() => navigation.navigate('NewChat')}>
          <Text style={styles.newButtonText}>＋</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2878D0" />
          <Text style={styles.info}>Loading conversations...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <Text style={styles.info}>Please check your connection.</Text>
        </View>
      ) : (
        <FlatList
          data={chats}
          keyExtractor={item => item.id}
          contentContainerStyle={chats.length === 0 ? styles.emptyContainer : styles.list}
          renderItem={render}
          ListEmptyComponent={empty}
        />
      )}
    </View>
  );
};

export default ChatListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 60,
    padding: 10,
  },
  heading: {
    fontSize: 23,
    fontWeight: '700',
    color: '#222222',
  },
  newButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2878D0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  newButtonText: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 32,
  },
  list: {
    paddingHorizontal: 16,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#DCEBFA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 21,
    color: '#2878D0',
    fontWeight: '700',
  },
  details: {
    flex: 1,
    marginLeft: 13,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222222',
  },
  lastMessage: {
    fontSize: 13,
    color: '#777777',
    marginTop: 5,
  },
  time: {
    fontSize: 11,
    color: '#888888',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  info: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
  },
  error: {
    color: '#D93025',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    padding: 25,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 8,
  },
});