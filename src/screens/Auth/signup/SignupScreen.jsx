// React imports
import React, { useState } from 'react';
// React Native components
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Styles
import Styles from './Styles';

import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';
import SocialButton from '../../../components/common/SocialButton';

import { STRINGS } from '../../../constants/Strings';
// SVG Icons
import Eye from '../../../assets/svg/Eye.svg';
import Google from '../../../assets/svg/Google.svg';
import Facebook from '../../../assets/svg/Facebook.svg';
import Finger from '../../../assets/svg/Finger.svg';

export default function SignupScreen({ navigation }) {
  // Signup form data
  const [formData, setFormData] = useState({
    fullName: '',
    password: '',
    email: '',
    mobile: '',
    dob: '',
  });

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Signup button
  const handleSignup = () => {
    console.log(formData);

    navigation.navigate('Main');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View>
        <Header title={STRINGS.NEW_ACCOUNT} />

        <View style={Styles.formContainer}>
          <Text style={Styles.inputLabel}>Full Name</Text>

          <AppInput
            placeholder="Enter your full name"
            value={formData.fullName}
            onChangeText={text => handleChange('fullName', text)}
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

          <Text style={Styles.inputLabel}>Email</Text>

          <AppInput
            placeholder={STRINGS.EMAIL_PLACEHOLDER}
            keyboardType="email-address"
            value={formData.email}
            onChangeText={text => handleChange('email', text)}
          />

          <Text style={Styles.inputLabel}>Mobile Number</Text>

          <AppInput
            placeholder="Enter mobile number"
            keyboardType="phone-pad"
            value={formData.mobile}
            onChangeText={text => handleChange('mobile', text)}
          />

          <Text style={Styles.inputLabel}>Date of Birth</Text>

          <AppInput
            placeholder="DD/MM/YYYY"
            value={formData.dob}
            onChangeText={text => handleChange('dob', text)}
          />

          <Text style={{ marginVertical: 15 }}>
            By continuing, you agree to the Terms of Use and Privacy Policy.
          </Text>

          <View style={Styles.bottomContainer}>
            <CustomButton text={STRINGS.SIGN_UP} onPress={handleSignup} />

            <Text style={Styles.orText}>or sign up with</Text>

            <View style={Styles.socialContainer}>
              <SocialButton Icon={Google} />
              <SocialButton Icon={Facebook} />
              <SocialButton Icon={Finger} />
            </View>

            <Text style={Styles.signupText}>
              Already have an account?{' '}
              <Text
                style={Styles.loginLink}
                onPress={() => navigation.navigate('Login')}
              >
                Log In
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
