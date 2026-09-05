import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import io from 'socket.io-client';

export function InboxScreen() {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [socket, setSocket] = useState<any>(null);
  const userId = 'mock_mobile_user_1'; // Would come from auth context

  useEffect(() => {
    const newSocket = io('http://localhost:5000', {
      query: { userId },
      transports: ['websocket']
    });

    newSocket.on('connect', () => {
      console.log('Mobile connected to chat gateway');
    });

    newSocket.on('messageReceived', (data) => {
      setMessages(prev => [...prev, data]);
    });

    setSocket(newSocket);

    // Initial mock messages
    setMessages([
      { senderId: 'investor_1', text: 'Loved your pitch! Are you available to chat?', timestamp: new Date(Date.now() - 3600000).toISOString(), isMe: false },
    ]);

    return () => {
      newSocket.close();
    };
  }, []);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage = {
      senderId: userId,
      text: inputText,
      timestamp: new Date().toISOString(),
      isMe: true,
    };

    setMessages(prev => [...prev, newMessage]);
    socket?.emit('sendMessage', { to: 'investor_1', text: inputText });
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
      </View>

      <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
        {messages.map((msg, index) => (
          <View key={index} style={[styles.messageBubble, msg.isMe ? styles.myMessage : styles.theirMessage]}>
            <Text style={[styles.messageText, msg.isMe ? styles.myMessageText : styles.theirMessageText]}>
              {msg.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          placeholderTextColor="#666"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
    gap: 12,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 16,
    borderRadius: 20,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#38BDF8',
    borderBottomRightRadius: 4,
  },
  theirMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  myMessageText: {
    color: 'black',
    fontWeight: '500',
  },
  theirMessageText: {
    color: 'white',
  },
  inputContainer: {
    padding: 20,
    paddingBottom: 40, // safe area padding
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#222',
    backgroundColor: '#0F0F0F',
  },
  input: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    color: 'white',
    padding: 16,
    borderRadius: 24,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  sendButton: {
    backgroundColor: '#38BDF8',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  sendButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
