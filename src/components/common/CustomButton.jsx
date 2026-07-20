import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

export default function CustomButton({ text, buttonStyle, textStyle }) {
  return (
    <View>
      <TouchableOpacity style={[Styles.btn, buttonStyle]}>
        <Text style={[Styles.txt, textStyle]}>{text}</Text>
      </TouchableOpacity>
    </View>
  );
}

const Styles = StyleSheet.create({
  btn: {
    backgroundColor: '#2260FF',
    width: ms(240),
    height: vs(40),
    borderRadius: 30,
    marginBottom: ms(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  txt: {
    textAlign: 'center',
    color: '#fff',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(24),
  },
});
