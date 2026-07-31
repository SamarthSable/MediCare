import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Professional from '../../assets/svg/Professional.svg';

import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import Star from '../../assets/svg/Star.svg';
export default function ProfessionalHeader({ doctor, varient }) {
  return (
    <View style={Styles.container}>
      <View style={Styles.leftContent}>
        <View style={Styles.iconCircle}>
          <Professional width={16} height={16} color="#fff" />
        </View>
        <Text style={Styles.heading}>Professional Doctor</Text>
      </View>
      {varient == 'Rating' && (
        <View style={Styles.badge}>
          <Star color="#2260FF" />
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
    marginBottom: ms(4),
  },
  heading: {
    color: '#2260FF',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonStyle: {
    backgroundColor: '#2260FF',
    height: vs(17.45),
    width: s(18),
    marginHorizontal: ms(4),
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    backgroundColor: '#fff',
    paddingHorizontal: ms(4),
    paddingVertical: vs(2),
    borderRadius: ms(20),
  },

  badgeText: {
    fontSize: ms(12),
    fontFamily: FONTS.LIGHT,
    color: '#2260FF',
  },
  iconCircle: {
    width: ms(21),
    height: ms(21),
    borderRadius: ms(14),
    backgroundColor: '#2260FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: ms(4),
  },
});
