import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { ms, vs } from 'react-native-size-matters';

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
    backgroundColor: '#2260FF',
    alignItems: 'center',
    borderRadius: ms(15),
    marginTop: vs(4),
  },

  buttonContainer: {
    paddingVertical: vs(2),
  },
  heading: {
    color: '#fff',
    fontSize: ms(12),
  },
});
