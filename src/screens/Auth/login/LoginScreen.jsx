// React imports
import React, { useState } from 'react';

// React Native components
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Styles
import Styles from './Styles';

// SVG Icons
import Eye from '../../../assets/svg/Eye.svg';
import Google from '../../../assets/svg/Google.svg';
import Facebook from '../../../assets/svg/Facebook.svg';
import Finger from '../../../assets/svg/Finger.svg';

// Common Components
import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';
import SocialButton from '../../../components/common/SocialButton';

// Constants
import { STRINGS } from '../../../constants/Strings';

export default function LoginScreen({ navigation }) {
  // Store login form values
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Control password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Handle login button
  const handleLogin = () => {
    console.log('Login Data:', formData);

    navigation.navigate('Main');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={Styles.container}>
        {/* Header */}
        <Header title={STRINGS.LOG_IN} />

        {/* Welcome Section */}
        <View style={Styles.welcomeContainer}>
          <Text style={Styles.welcomeTitle}>Welcome</Text>

          <Text style={Styles.welcomeDescription}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </View>

        {/* Login Form */}
        <View style={Styles.formContainer}>
          <Text style={Styles.inputLabel}>Email or Mobile Number</Text>

          <AppInput
            placeholder={STRINGS.EMAIL_PLACEHOLDER}
            keyboardType="email-address"
            value={formData.email}
            onChangeText={text => handleChange('email', text)}
          />

          <Text style={Styles.inputLabel}>Password</Text>

          <AppInput
            placeholder={STRINGS.PASSWORD}
            value={formData.password}
            onChangeText={text => handleChange('password', text)}
            secureTextEntry={!showPassword}
            rightIcon={<Eye />}
            onRightIconPress={() => setShowPassword(prev => !prev)}
          />
          <TouchableOpacity onPress={() => navigation.navigate('SetPass')}>
            <Text style={Styles.forgotPassword}>Forget Password</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Section */}
        <View style={Styles.bottomContainer}>
          <CustomButton text={STRINGS.LOG_IN} onPress={handleLogin} />

          <Text style={Styles.orText}>or sign up with</Text>

          <View style={Styles.socialContainer}>
            <SocialButton Icon={Google} />
            <SocialButton Icon={Facebook} />
            <SocialButton Icon={Finger} />
          </View>

          <Text style={Styles.signupText}>
            Don't have an account?{' '}
            <Text
              style={Styles.signupLink}
              onPress={() => navigation.navigate('SignUp')}
            >
              Sign Up
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
