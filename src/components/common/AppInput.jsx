// React imports
import React from 'react';

// React Native imports
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

// Third-party imports
import { vs } from 'react-native-size-matters';

// Constants
import { FONTS } from '../../constants/Fonts';
import {
  Colors,
  FontSizes,
  Radius,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';

const AppInput = ({
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  secureTextEntry = false,
  rightIcon,
  leftIcon,
  onRightIconPress,
  inputStyle,
  ...props
}) => {
  return (
    <View style={[styles.container, inputStyle]}>
      {leftIcon && (
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={onRightIconPress}
          activeOpacity={0.7}
        >
          {leftIcon}
        </TouchableOpacity>
      )}

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.Text_Secondary}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        {...props}
      />

      {rightIcon && (
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={onRightIconPress}
          activeOpacity={0.7}
        >
          {rightIcon}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default AppInput;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: vs(36),
    backgroundColor: Colors.Primary_Light,
    borderRadius: Radius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    marginBottom: VerticalSpacing.lg,
  },

  input: {
    flex: 1,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.REGULAR,
    color: Colors.Text_Primary,
  },

  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
