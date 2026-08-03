import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

export default function ChatBubble({ item }) {
  const isDoctor = item.sender === 'doctor';

  return (
    <View
      style={[
        styles.container,
        isDoctor ? styles.rightContainer : styles.leftContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          isDoctor ? styles.rightBubble : styles.leftBubble,
        ]}
      >
        <Text style={styles.message}>{item.message}</Text>

        <View
          style={[styles.tail, isDoctor ? styles.rightTail : styles.leftTail]}
        />
      </View>

      <Text
        style={[styles.time, isDoctor ? styles.rightTime : styles.leftTime]}
      >
        {item.time}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: vs(18),
  },

  leftContainer: {
    alignItems: 'flex-start',
  },

  rightContainer: {
    alignItems: 'flex-end',
  },

  bubble: {
    maxWidth: '78%',
    borderRadius: ms(22),
    paddingHorizontal: ms(18),
    paddingVertical: ms(14),
    position: 'relative',
  },

  leftBubble: {
    backgroundColor: '#EEF3FF',
    borderBottomLeftRadius: ms(4),
  },

  rightBubble: {
    backgroundColor: '#CAD6FF',
    borderBottomRightRadius: ms(4),
  },

  message: {
    color: '#444',
    fontFamily: FONTS.REGULAR,
    fontSize: ms(14),
    lineHeight: ms(20),
  },

  time: {
    marginTop: vs(5),
    fontSize: ms(13),
    color: '#7F98FF',
    fontFamily: FONTS.REGULAR,
  },

  leftTime: {
    marginLeft: ms(4),
  },

  rightTime: {
    marginRight: ms(4),
  },

  tail: {
    position: 'absolute',
    bottom: 0,
    width: 0,
    height: 0,
  },

  leftTail: {
    left: -s(6),
    borderTopWidth: s(10),
    borderRightWidth: s(20),
    borderTopStartRadius: s(10),
    borderTopColor: '#EEF3FF',
    borderRightColor: 'transparent',
  },

  rightTail: {
    right: -s(6),
    borderTopWidth: s(10),
    borderLeftWidth: s(20),
    borderTopEndRadius: s(10),
    borderTopColor: '#CAD6FF',
    borderLeftColor: 'transparent',
  },
});
