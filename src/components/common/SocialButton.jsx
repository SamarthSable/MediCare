import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { s, vs } from 'react-native-size-matters';

const SocialButton = ({ Icon }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn}>
        <Icon width={24} height={24} />
      </TouchableOpacity>
    </View>
  );
};

export default SocialButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  btn: {
    backgroundColor: '#CAD6FF',
    borderRadius: '100%',
    width: s(40),
    height: vs(35),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
