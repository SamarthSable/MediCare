import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FONTS } from '../../constants/Fonts';
import { useNavigation } from '@react-navigation/native';
export default function PaymentOptionCard({
  title,
  Icon,
  value,
  selected,
  onPress,
  newPage,
}) {
  const isSelected = selected === value;
  const navigation = useNavigation();
  const handlePress = () => {
    onPress(value);

    if (newPage) {
      navigation.navigate(newPage);
    }
  };
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={[styles.container, isSelected && styles.selectedContainer]}
    >
      <View style={styles.left}>
        <Icon width={24} height={24} color="#2260FF" />

        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.radioOuter}>
        <View
          style={[styles.radioInner, isSelected && styles.radioInnerActive]}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 58,
    borderRadius: 18,
    backgroundColor: '#ECF1FF',
    paddingHorizontal: 18,
    marginBottom: 15,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  selectedContainer: {
    borderWidth: 2,
    borderColor: '#2260FF',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    fontFamily: FONTS.REGULAR,
    marginLeft: 14,
    color: '#809CFF',
    fontSize: 20,
  },

  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2260FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#2260FF',
  },
  radioInnerActive: {
    backgroundColor: '#2260FF',
  },
});
