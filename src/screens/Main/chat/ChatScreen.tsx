import { Chat, IMessage } from '@kesha-antonov/react-native-chat';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { collection, doc, onSnapshot } from '@react-native-firebase/firestore';

import { BackButton } from '@/components';
import { auth, db } from '@/constants/firebase';
import { useSpeech } from '@/hooks';
import { useChatMessages } from '@/hooks/useChat';
import { sendMessage } from '@/services';

import { isExpoGo, MOCK_EXPO_USER } from '@/constants/expoGo';

let firebaseFirestore: any = null;
if (!isExpoGo) { firebaseFirestore = require('@react-native-firebase/firestore') };

const ChatScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { chatId, otherUserId, otherUserName } = route.params || {};
  const currentUserId = isExpoGo ? MOCK_EXPO_USER.uid : auth?.currentUser?.uid;
  //   const currentUserId = auth.currentUser?.uid;
  const { messages, loading, error } = useChatMessages(chatId);
  const { handleStop, recognizing, transcript, transcribing, transcribeAudioFile } = useSpeech();

  // Track the other user's online status
  const [isOtherUserOnline, setIsOtherUserOnline] = useState(isExpoGo);
  const [localMessages, setLocalMessages] = useState<any[]>([
    {
      id: 'welcome-1',
      text: 'Hey! Testing Chat & Voice in Expo Go.',
      senderId: otherUserId || 'other-user',
      timestamp: { toDate: () => new Date(Date.now() - 60000) },
    },
  ]);

  const [inputText, setInputText] = useState('');

  const ignoreNextTranscriptRef = useRef(false);

  useEffect(() => {
    if (transcript) {
      if (ignoreNextTranscriptRef.current) {
        ignoreNextTranscriptRef.current = false;
        return;
      }
      setInputText((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript));
    }
    // if (transcript) { setInputText(transcript)}
  }, [transcript]);

  useEffect(() => {
    if (isExpoGo || !otherUserId) return;
    const { collection, doc, onSnapshot } = firebaseFirestore;

    // if (!otherUserId) return;

    const unsubscribe = onSnapshot(doc(collection(db, 'users'), otherUserId),
      (snapshot: any) => {
        // const userData = snapshot.data();
        // console.log('User B data:', userData);
        setIsOtherUserOnline(Boolean(snapshot.data()?.isOnline));
      },
      (err: any) => console.error('Presence listener error:', err)
    );
    return () => unsubscribe();
  }, [otherUserId]);

  const activeMessages = isExpoGo ? localMessages : messages;

  const chatMessages: IMessage[] = useMemo(() => {
    return [...activeMessages].reverse().map((message: any) => ({
      _id: message.id,
      text: message.text || '',
      createdAt: message.timestamp?.toDate?.() || new Date(),
      user: {
        _id: message.senderId,
        name: message.senderId === currentUserId ? 'You' : otherUserName || 'User',
      },
    }));
  }, [activeMessages, currentUserId, otherUserName]);


  const handleSend = useCallback(async (newMessages: IMessage[] = []) => {
    // console.log('[ChatScreen] handleSend triggered with:', JSON.stringify(newMessages, null, 2));

    const audioMsg: any = newMessages.find((m: any) => m.audio || m.audioUrl || m.uri);
    const audioUri = audioMsg?.audio || audioMsg?.audioUrl || audioMsg?.uri;

    if (audioUri) {
      console.log('[ChatScreen] Audio detected, sending to transcribeAudioFile:', audioUri);
      await transcribeAudioFile(audioUri);
      return;
    }

    if (recognizing) {
      ignoreNextTranscriptRef.current = true;
      handleStop();
    }
    //  if (recognizing) { handleStop() }
    setInputText('');


    if (isExpoGo) {
      const added = newMessages
        .filter((m) => m.text?.trim())
        .map((m) => ({
          id: Date.now().toString() + Math.random(),
          text: m.text.trim(),
          senderId: currentUserId,
          timestamp: { toDate: () => new Date() },
        }));
      setLocalMessages((prev) => [...prev, ...added]);
      return;
    }


    try {
      for (const message of newMessages) {
        const text = message.text?.trim();
        if (text) { await sendMessage(chatId, otherUserId, text) }
      }
    } catch (error) {
      console.error('Send message error:', error);
      Alert.alert('Message Failed', 'Unable to send your message. Please try again.');
    }
  }, [chatId, otherUserId, recognizing, handleStop, currentUserId, transcribeAudioFile]);


  // const renderActions = useCallback(() => {
  //   return (
  //     <TouchableOpacity
  //       style={{ padding: 10, justifyContent: 'center', alignItems: 'center' }}
  //       onPress={recognizing ? handleStop : handleStart}
  //       disabled={transcribing}
  //       accessibilityLabel={recognizing ? 'Stop voice input' : 'Start voice input'}
  //     >
  //       {transcribing ? (
  //         <ActivityIndicator size="small" color="#2878D0" />
  //       ) : (
  //         <Ionicons name={recognizing ? 'stop-circle' : 'mic'} size={24} color={recognizing ? '#f02c22' : '#021325'} />
  //       )}
  //     </TouchableOpacity>
  //   );
  // }, [recognizing, transcribing, handleStart, handleStop]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <BackButton onPress={() => navigation.navigate('ChatList')} showText={false} />
          <Text style={styles.headerName}>{otherUserName || 'Chat'}</Text>
        </View>
        <View style={styles.headerInfo}>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: isOtherUserOnline ? '#22C55E' : '#9CA3AF' }]} />
            <Text style={styles.statusText}>{isOtherUserOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </View>
      </View>

      {!isExpoGo && loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2878D0" />
          <Text style={styles.info}>Loading messages...</Text>
        </View>
      ) : !isExpoGo && error && messages.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : !currentUserId ? (
        <View style={styles.center}>
          <Text style={styles.error}>Please sign in to use chat.</Text>
        </View>
      ) : (
        <View style={styles.chatContainer}>
          {transcribing && (
            <View style={styles.transcribingBanner}>
              <ActivityIndicator size="small" color="#2878D0" />
              <Text style={styles.info}>Transcribing...</Text>
            </View>
          )}
          <Chat
            messages={chatMessages}
            onSend={handleSend}
            user={{ _id: currentUserId, name: 'You' }}
            appearance="plain"
            colorScheme="light"
            text={inputText}
            textInputProps={{ onChangeText: setInputText }}
            audioRecording={{ isEnabled: true }}
          // renderActions={renderActions}
          />
        </View>
      )}
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  header: {
    padding: 18,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  headerInfo: {
    marginLeft: 12,
  },
  headerName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222222',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },
  chatContainer: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  info: {
    color: '#888888',
    fontSize: 13,
  },
  error: {
    color: '#D93025',
    fontSize: 15,
  },
  transcribingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
    backgroundColor: '#EEF5FC',
  },
});

