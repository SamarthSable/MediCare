import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Professional from '../../assets/svg/Professional.svg';

import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import Star from '../../assets/svg/Star.svg';
import {
  Colors,
  FontSizes,
  Radius,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';
export default function ProfessionalHeader({ doctor, varient }) {
  return (
    <View style={Styles.container}>
      <View style={Styles.leftContent}>
        <View style={Styles.iconCircle}>
          <Professional width={16} height={16} color={Colors.White} />
        </View>
        <Text style={Styles.heading}>Professional Doctor</Text>
      </View>
      {varient == 'Rating' && (
        <View style={Styles.badge}>
          <Star color={Colors.Primary} />
          <Text style={Styles.badgeText}>{doctor.ratings.toFixed(1)}</Text>
        </View>
      )}
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: Spacing.xxs,
  },
  heading: {
    color: Colors.Primary,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonStyle: {
    backgroundColor: Colors.Primary,
    height: vs(17.45),
    width: s(18),
    marginHorizontal: ms(4),
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    backgroundColor: Colors.Background,
    paddingHorizontal: Spacing.xxs,
    paddingVertical: VerticalSpacing.xxs,
    borderRadius: Radius.lg,
  },

  badgeText: {
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.LIGHT,
    color: Colors.Primary,
  },
  iconCircle: {
    width: ms(21),
    height: ms(21),
    borderRadius: Radius.xs,
    backgroundColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: Spacing.xxs,
  },
});
