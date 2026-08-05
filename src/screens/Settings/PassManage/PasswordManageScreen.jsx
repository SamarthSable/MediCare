// React imports
import React, { useState } from 'react';

// React Native imports
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
// Components
import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';

// Styles
import Styles from './Style';

// SVG
import Ionicons from 'react-native-vector-icons/Ionicons';

// Constants
import { STRINGS } from '../../../constants/Strings';
import { Colors } from '../../../constants/GloablStyle';

export default function PasswordManageScreen() {
  const navigation = useNavigation();
  // Store password fields
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Password visibility
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Handle input changes
  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Update password
  const handleCreatePassword = () => {
    // console.log(formData);

    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={Styles.container}>
      {/* Header */}
      <Header title={'Password Manager'} />

      {/* Form */}
      <View style={Styles.formContainer}>
        <Text style={Styles.inputLabel}>Current Password</Text>

        <AppInput
          placeholder={STRINGS.Password}
          value={formData.currentPassword}
          onChangeText={text => handleChange('currentPassword', text)}
          secureTextEntry={!showCurrentPassword}
          rightIcon={
            <Ionicons
              name={showCurrentPassword ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={Colors.Primary}
            />
          }
          onRightIconPress={() => setShowCurrentPassword(prev => !prev)}
        />
        <TouchableOpacity onPress={() => navigation.navigate('SetPass')}>
          <Text style={Styles.forgotPassword}>Forget Password</Text>
        </TouchableOpacity>

        <Text style={Styles.inputLabel}>New Password</Text>

        <AppInput
          placeholder={STRINGS.Password}
          value={formData.newPassword}
          onChangeText={text => handleChange('newPassword', text)}
          secureTextEntry={!showNewPassword}
          rightIcon={
            <Ionicons
              name={showNewPassword ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={Colors.Primary}
            />
          }
          onRightIconPress={() => setShowNewPassword(prev => !prev)}
        />

        <Text style={Styles.inputLabel}>Confirm New Password</Text>

        <AppInput
          placeholder={STRINGS.Password}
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
          <CustomButton text="Change Password" onPress={handleCreatePassword} />
        </View>
      </View>
    </SafeAreaView>
  );
}
