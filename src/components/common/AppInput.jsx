// React imports
import React from 'react';

// React Native imports
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

// Third-party imports
import { ms, vs } from 'react-native-size-matters';

// Constants
import { FONTS } from '../../constants/Fonts';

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
        placeholderTextColor="#809CFF"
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
    backgroundColor: '#CAD6FF',
    borderRadius: ms(16),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(8),
    marginBottom: vs(10),
  },

  input: {
    flex: 1,
    fontSize: ms(16),
    fontFamily: FONTS.REGULAR,
    color: '#000',
  },

  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
