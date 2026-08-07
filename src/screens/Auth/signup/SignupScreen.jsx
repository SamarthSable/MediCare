// React imports
import React, { useState } from 'react';

// React Native components
import {
  View,
  Text,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
// Redux
import { useDispatch, useSelector } from 'react-redux';
import { signupThunk } from '../../../redux/thunks/authThunk';

// Styles
import Styles from './Styles';

// Components
import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';
import SocialButton from '../../../components/common/SocialButton';

// Constants
import { STRINGS } from '../../../constants/Strings';

// SVG Icons

import Google from '../../../assets/svg/Google.svg';
import Facebook from '../../../assets/svg/Facebook.svg';
import Finger from '../../../assets/svg/Finger.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../../../constants/GloablStyle';
import { showSnackbar } from '../../../redux/slices/snackbarSlice';

export default function SignupScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { loading } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    fullName: '',
    password: '',
    email: '',
    mobile: '',
    dob: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSignup = async () => {
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password.trim() ||
      !formData.mobile.trim() ||
      !formData.dob.trim()
    ) {
      dispatch(
        showSnackbar({
          message: 'Please fill all fields.',
          type: 'error',
        }),
      );
      return;
    }

    const result = await dispatch(
      signupThunk({
        name: formData.fullName,
        email: formData.email.trim(),
        password: formData.password,
        mobile_number: Number(formData.mobile),
        dob: formData.dob,
        avatar:
          'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/57.jpg',
      }),
    );

    if (signupThunk.fulfilled.match(result)) {
      dispatch(
        showSnackbar({
          message: 'Account created successfully.',
          type: 'success',
        }),
      );

      navigation.navigate('Login');
    }

    if (signupThunk.rejected.match(result)) {
      dispatch(
        showSnackbar({
          message: result.payload || 'Signup failed. Something went wrong.',
          type: 'error',
        }),
      );
    }
  };

  return (
    <SafeAreaView style={Styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 20,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View>
            <Header title={STRINGS.New_Account} />

            <View style={Styles.formContainer}>
              <Text style={Styles.inputLabel}>Full Name</Text>

              <AppInput
                placeholder="Enter your full name"
                value={formData.fullName}
                onChangeText={text => handleChange('fullName', text)}
              />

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

              <Text style={Styles.inputLabel}>Email</Text>

              <AppInput
                placeholder={STRINGS.Email_Placeholder}
                keyboardType="email-address"
                autoCapitalize="none"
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
              <View style={Styles.policyContainer}>
                <Text>By continuing, you agree to </Text>
                <Text>
                  <Text style={Styles.loginLink}>Terms of Use</Text> and{' '}
                  <Text style={Styles.loginLink}>Privacy Policy</Text>
                </Text>
              </View>
              <View style={Styles.bottomContainer}>
                <CustomButton
                  text={loading ? 'Creating Account...' : STRINGS.Sign_Up}
                  onPress={handleSignup}
                  disabled={loading}
                />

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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
