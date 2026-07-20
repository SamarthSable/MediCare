import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

const AppInput = ({
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  secureTextEntry = false,
  rightIcon,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#809CFF"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
      />

      {rightIcon && (
        <TouchableOpacity style={styles.iconContainer}>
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
    height: vs(40),
    backgroundColor: '#ECF1FF',
    borderRadius: ms(16),

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: ms(16),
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
    marginLeft: ms(10),
  },
});
