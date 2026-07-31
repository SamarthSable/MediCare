import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { s, vs } from 'react-native-size-matters';

const SocialButton = ({
  Icon,
  buttonStyle,
  iconWidth = s(24),
  iconHeight = vs(24),
  onPress,
  iconColor,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.btn, buttonStyle]} onPress={onPress}>
        <Icon
          width={iconWidth}
          height={iconHeight}
          stroke={iconColor || '#2260FF'}
          fill={iconColor || 'none'}
          color={iconColor || '#2260FF'}
        />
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
