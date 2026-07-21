// React imports
import React from 'react';

// React Native imports
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Third-party imports
import { ms, vs } from 'react-native-size-matters';

// Constants
import { FONTS } from '../../constants/Fonts';

export default function CustomButton({
  text,
  buttonStyle,
  textStyle,
  onPress,
  disabled = false,
}) {
  return (
    <View>
      <TouchableOpacity
        style={[styles.btn, buttonStyle, disabled && { opacity: 0.5 }]}
        onPress={onPress}
        disabled={disabled}
      >
        <Text style={[styles.txt, textStyle]}>{text}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#2260FF',
    width: ms(240),
    height: vs(40),
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: ms(5),
  },

  txt: {
    color: '#fff',
    fontSize: ms(24),
    fontFamily: FONTS.MEDIUM,
    textAlign: 'center',
  },
});
