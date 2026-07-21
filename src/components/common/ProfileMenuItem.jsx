import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

import SocialButton from './SocialButton';
import LeftVector from '../../assets/svg/leftVector.svg';
import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

export default function ProfileMenuItem({ Icon, title, newPage }) {
  const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.navigate(newPage)}>
      <View style={styles.container}>
        {/* Left Section */}
        <View style={styles.leftContainer}>
          <SocialButton Icon={Icon} />
          <Text style={styles.title}>{title}</Text>
        </View>

        {/* Right Arrow */}
        <LeftVector />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',
    borderRadius: ms(18),

    paddingHorizontal: ms(16),
    paddingVertical: vs(6),

    marginVertical: vs(1),
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    marginLeft: ms(12),
    fontSize: ms(16),
    fontFamily: FONTS.MEDIUM,
    color: '#000',
  },
});
