import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { auth } from '@/constants/firebase';

const ChatBubble = ({ message }: { message: any }) => {
  const currentUserId = auth.currentUser?.uid;
  const isMyMessage = message.senderId === currentUserId;

  const formatTime = (timestamp: any) => {
    if (!timestamp?.toDate) return '';
    return timestamp.toDate().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={[styles.row, isMyMessage ? styles.myRow : styles.otherRow]}>
      <View style={[styles.bubble, isMyMessage ? styles.myBubble : styles.otherBubble]}>
        <Text style={[styles.messageText, isMyMessage && styles.myText]}>{message.text}</Text>
        <Text style={[styles.time, isMyMessage && styles.myTime]}>{formatTime(message.timestamp)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    width: '100%',
    marginVertical: 5,
  },
  myRow: {
    alignItems: 'flex-end',
  },
  otherRow: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '82%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  myBubble: {
    backgroundColor: '#2878D0',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    color: '#222222',
  },
  myText: {
    color: '#FFFFFF',
  },
  time: {
    fontSize: 10,
    color: '#888888',
    textAlign: 'right',
    marginTop: 5,
  },
  myTime: {
    color: '#E2EEFF',
  },
});

export default ChatBubble;
