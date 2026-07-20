import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Vector from '../../assets/svg/Vector.svg';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

const Header = ({ title }) => {
  return (
    <View style={styles.container}>
      <Vector />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(24),
    paddingVertical: vs(16),
  },

  title: {
    // flex: 1,
    textAlign: 'center',
    marginLeft: ms(16),
    fontSize: ms(24),
    fontFamily: FONTS.SEMIBOLD,
    color: '#2260FF',
  },
});
