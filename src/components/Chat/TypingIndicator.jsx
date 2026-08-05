import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes } from '../../constants/GloablStyle';

export default function TypingIndicator() {
  return <Text style={styles.text}>Dr. Olivia is typing...</Text>;
}

const styles = StyleSheet.create({
  text: {
    marginTop: vs(8),
    marginBottom: vs(20),
    color: Colors.Primary,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.MEDIUM,
  },
});
