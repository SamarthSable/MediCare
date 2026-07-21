import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ms, vs } from 'react-native-size-matters';

import Vector from '../../assets/svg/Vector.svg';
import { FONTS } from '../../constants/Fonts';

const Header = ({ title }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Vector />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      {/* Keeps the title centered */}
      <View style={styles.backButton} />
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

  backButton: {
    width: ms(24),
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: ms(24),
    fontFamily: FONTS.SEMIBOLD,
    color: '#2260FF',
  },
});
