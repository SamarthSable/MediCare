import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Styles from './Styles';

import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';

import { STRINGS } from '../../../constants/Strings';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../constants/GloablStyle';

export default function SetPassScreen() {
  const navigation = useNavigation();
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
        <Header title={STRINGS.Set_Pass} />

        {/* Description */}
        <Text style={Styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>

        {/* Form */}
        <View style={Styles.formContainer}>
          <Text style={Styles.inputLabel}>Password</Text>

          <AppInput
            placeholder={STRINGS.Password}
            value={formData.password}
            onChangeText={text => handleChange('password', text)}
            secureTextEntry={!showPassword}
            rightIcon={
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color={Colors.Primary}
              />
            }
            onRightIconPress={() => setShowPassword(prev => !prev)}
          />

          <Text style={Styles.inputLabel}>Confirm Password</Text>

          <AppInput
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={text => handleChange('confirmPassword', text)}
            secureTextEntry={!showConfirmPassword}
            rightIcon={
              <Ionicons
                name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                size={22}
                color={Colors.Primary}
              />
            }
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
