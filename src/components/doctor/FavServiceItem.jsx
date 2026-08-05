import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ms, s, vs } from 'react-native-size-matters';

import Heart from '../../assets/svg/Heart.svg';
import DownVector from '../../assets/icons/DownVector.svg';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes } from '../../constants/GloablStyle';

export default function FavServiceItem({ item }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        activeOpacity={0.8}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.left}>
          <Heart color={Colors.White} height={ms(18)} width={ms(18)} />

          <Text style={styles.title}>{item.department}</Text>
        </View>

        <View style={styles.arrowCircle}>
          <DownVector width={ms(14)} height={ms(14)} color={Colors.Primary} />
        </View>
      </TouchableOpacity>

      {expanded && (
        <>
          <View style={styles.description}>
            <Text style={styles.descriptionText}>{item.description}</Text>
          </View>

          <TouchableOpacity style={styles.doctorButton}>
            <Text style={styles.doctorText}>looking doctors</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: vs(14),
  },

  header: {
    backgroundColor: Colors.Primary,
    borderRadius: ms(30),
    height: vs(42),

    paddingHorizontal: ms(16),

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(10),
  },

  title: {
    color: Colors.White,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.SEMIBOLD,
  },

  arrowCircle: {
    width: ms(28),
    height: ms(28),
    borderRadius: ms(20),
    backgroundColor: Colors.Background,

    justifyContent: 'center',
    alignItems: 'center',
  },

  description: {
    backgroundColor: Colors.Primary_Light,
    borderRadius: ms(20),

    marginTop: vs(12),
    paddingHorizontal: ms(18),
    paddingVertical: vs(18),
  },

  descriptionText: {
    textAlign: 'center',
    color: Colors.Text_Primary,
    fontSize: FontSizes.Small,
    lineHeight: ms(20),
    fontFamily: FONTS.REGULAR,
  },

  doctorButton: {
    marginTop: vs(12),

    backgroundColor: Colors.Primary_Light,
    borderRadius: ms(20),

    height: vs(38),

    justifyContent: 'center',
    alignItems: 'center',
  },

  doctorText: {
    color: Colors.Primary,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.SEMIBOLD,
  },
});
