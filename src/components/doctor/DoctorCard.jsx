import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';
import { ms, s, vs } from 'react-native-size-matters';

import Star from '../../assets/svg/Star.svg';
import Chat from '../../assets/svg/Chat.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';

import { FONTS } from '../../constants/Fonts';

export default function DoctorCard() {
  return (
    <View style={styles.container}>
      {/* Doctor Image */}
      <Image
        source={require('../../assets/images/Doctor1.png')}
        style={styles.image}
      />

      {/* Doctor Details */}
      <View style={styles.content}>
        <View style={styles.info}>
          <Text style={styles.name}>Dr. Olivia Turner, M.D.</Text>
          <Text style={styles.dept}>Dermato-Endocrinology</Text>
        </View>

        <View style={styles.bottomRow}>
          {/* Rating */}
          <View style={styles.badge}>
            <Star />
            <Text style={styles.badgeText}>4.5</Text>
          </View>

          {/* Reviews */}
          <View style={styles.badge}>
            <Chat />
            <Text style={styles.badgeText}>40</Text>
          </View>

          {/* Action Icons */}
          <View style={styles.iconRow}>
            <View style={styles.iconCircle}>
              <QuestionMark />
            </View>

            <View style={styles.iconCircle}>
              <Heart />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#CAD6FF',
    padding: ms(10),
    borderRadius: ms(17),
    width: '85%',
    gap: s(15),
    alignItems: 'center',
  },

  image: {
    width: s(58),
    height: vs(50),
    resizeMode: 'cover',
  },

  content: {
    flex: 1,
  },

  info: {
    backgroundColor: '#fff',
    padding: ms(8),
    borderRadius: ms(17),
  },

  name: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(14),
  },

  dept: {
    fontFamily: FONTS.LIGHT,
    fontSize: ms(12),
    color: '#666',
    marginTop: 0,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: vs(2),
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
    color: '#000',
  },

  iconRow: {
    flexDirection: 'row',
    gap: ms(8),
  },

  iconCircle: {
    width: ms(20),
    height: ms(20),
    borderRadius: ms(15),
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
