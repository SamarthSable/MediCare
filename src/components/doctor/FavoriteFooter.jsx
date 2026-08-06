import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { ms, vs } from 'react-native-size-matters';
import { Colors, FontSizes } from '../../constants/GloablStyle';

export default function FavoriteFooter() {
  return (
    <View style={Styles.container}>
      <TouchableOpacity style={Styles.buttonContainer}>
        <Text style={Styles.heading}>Make Appointment</Text>
      </TouchableOpacity>
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: Colors.Primary,
    alignItems: 'center',
    borderRadius: ms(15),
    marginTop: vs(4),
  },

  buttonContainer: {
    paddingVertical: vs(2),
  },
  heading: {
    color: Colors.White,
    fontSize: FontSizes.Tiny,
  },
});
