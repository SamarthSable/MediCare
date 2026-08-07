import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

import SocialButton from './SocialButton';
import LeftVector from '../../assets/svg/leftVector.svg';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import {
  Colors,
  FontSizes,
  Radius,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';

export default function ProfileMenuItem({ Icon, title, newPage, onPress }) {
  const navigation = useNavigation();

  const handlePress = () => {
    if (onPress) {
      onPress();
    }
    if (newPage) {
      if (typeof newPage === 'string') {
        navigation.navigate(newPage);
      } else {
        navigation.navigate(newPage.name, newPage.params);
      }
    }
  };

  return (
    <TouchableOpacity onPress={handlePress}>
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

    backgroundColor: Colors.Background,
    borderRadius: Radius.md,

    paddingHorizontal: Spacing.xxl,
    paddingVertical: VerticalSpacing.sm,

    marginVertical: vs(1),
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    marginLeft: ms(12),
    fontSize: FontSizes.medium,
    fontFamily: FONTS.MEDIUM,
    color: Colors.Text_Primary,
  },
});
