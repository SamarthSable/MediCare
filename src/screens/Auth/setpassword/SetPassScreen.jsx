import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Styles from './Styles';

import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';

import { STRINGS } from '../../../constants/Strings';

import Eye from '../../../assets/svg/Eye.svg';

export default function SetPassScreen({ navigation }) {
  // Store password fields
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Handle input changes
  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Create new password
  const handleCreatePassword = () => {
    console.log(formData);

    // TODO: Add validation and API call

    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={Styles.container}>
        {/* Header */}
        <Header title={STRINGS.SET_PASS} />

        {/* Description */}
        <Text style={Styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>

        {/* Form */}
        <View style={Styles.formContainer}>
          <Text style={Styles.inputLabel}>Password</Text>

          <AppInput
            placeholder={STRINGS.PASSWORD}
            value={formData.password}
            onChangeText={text => handleChange('password', text)}
            secureTextEntry={!showPassword}
            rightIcon={<Eye />}
            onRightIconPress={() => setShowPassword(prev => !prev)}
          />

          <Text style={Styles.inputLabel}>Confirm Password</Text>

          <AppInput
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={text => handleChange('confirmPassword', text)}
            secureTextEntry={!showConfirmPassword}
            rightIcon={<Eye />}
            onRightIconPress={() => setShowConfirmPassword(prev => !prev)}
          />

          <View style={Styles.bottomContainer}>
            <CustomButton
              text="Create New Password"
              onPress={handleCreatePassword}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
