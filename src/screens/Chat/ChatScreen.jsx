import React, { useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ms, s, vs } from 'react-native-size-matters';

import Header from '../../components/common/Header';

// Components
import ChatBubble from '../../components/Chat/ChatBubble';
import VoiceMessage from '../../components/Chat/VoiceMessage';
import TypingIndicator from '../../components/Chat/TypingIndicator';
import ChatInput from '../../components/Chat/ChatInput';
import { Colors } from '../../constants/GloablStyle';

export default function ChatScreen() {
  const flatListRef = useRef(null);

  const [message, setMessage] = useState('');

  const [chat, setChat] = useState([
    {
      id: '1',
      type: 'text',
      sender: 'doctor',
      message:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      time: '09:00',
    },
    {
      id: '2',
      type: 'text',
      sender: 'user',
      message:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      time: '09:30',
    },
    {
      id: '3',
      type: 'text',
      sender: 'doctor',
      message:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      time: '09:43',
    },
    {
      id: '4',
      type: 'voice',
      sender: 'user',
      avatar:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShifs3O6cLl4caT3Xvpp2PGX7R1sopzxSv3TR6Z8E44w&s=10',
      duration: '02:50',
      progress: 0.65,
      time: '09:50',
    },
    {
      id: '5',
      type: 'text',
      sender: 'doctor',
      message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
      time: '09:55',
    },
    {
      id: '6',
      type: 'typing',
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) {
      return;
    }

    const newMessage = {
      id: Date.now().toString(),
      type: 'text',
      sender: 'doctor',
      message,
      time: '10:00',
    };

    setChat(prev => [...prev, newMessage]);

    setMessage('');

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({
        animated: true,
      });
    }, 100);
  };

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'text':
        return <ChatBubble item={item} />;

      case 'voice':
        return <VoiceMessage item={item} />;

      case 'typing':
        return <TypingIndicator />;

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header
          title="Dr. Olivia Turner"
          vectorColor={Colors.White}
          color={{ color: Colors.White }}
          varient={'Chat'}
        />
      </View>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FlatList
          ref={flatListRef}
          data={chat}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({
              animated: true,
            })
          }
        />

        <ChatInput
          value={message}
          onChangeText={setMessage}
          onSend={handleSend}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
    paddingBottom: ms(60),
  },
  headerContainer: {
    backgroundColor: Colors.Primary,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: ms(20),
  },

  keyboard: {
    flex: 1,
  },

  listContainer: {
    paddingHorizontal: ms(20),
    paddingTop: vs(20),
    paddingBottom: vs(100),
  },
});
