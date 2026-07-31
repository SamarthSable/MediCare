import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

import Attachment from '../../assets/icons/Attachment.svg';
import Mic from '../../assets/icons/Mic.svg';
import Send from '../../assets/icons/Send.svg';

export default function ChatInput({ value, onChangeText, onSend }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Attachment width={20} height={20} color="#2260FF" />
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Type here..."
        placeholderTextColor="#809CFF"
        value={value}
        onChangeText={onChangeText}
        multiline
      />

      <TouchableOpacity style={styles.iconButton}>
        <Mic width={20} height={20} color="#2260FF" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.sendButton}
        activeOpacity={0.8}
        onPress={onSend}
      >
        <Send width={18} height={18} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#CAD6FF',

    paddingHorizontal: ms(18),
    paddingVertical: vs(12),

    borderTopWidth: 1,
    borderTopColor: '#E7ECFF',
  },

  iconButton: {
    width: s(42),
    height: s(42),

    borderRadius: s(21),

    backgroundColor: '#EEF3FF',

    justifyContent: 'center',
    alignItems: 'center',
  },

  input: {
    flex: 1,

    marginHorizontal: ms(12),

    minHeight: vs(46),
    maxHeight: vs(110),

    backgroundColor: '#EEF3FF',

    borderRadius: ms(24),

    paddingHorizontal: ms(18),
    paddingVertical: vs(10),

    color: '#333',

    fontFamily: FONTS.REGULAR,
    fontSize: ms(15),
  },

  sendButton: {
    width: s(46),
    height: s(46),

    borderRadius: s(23),

    backgroundColor: '#2260FF',

    justifyContent: 'center',
    alignItems: 'center',

    marginLeft: ms(10),
  },
});
