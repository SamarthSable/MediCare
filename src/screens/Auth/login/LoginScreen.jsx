// React imports
import React, { useState } from 'react';

// React Native components
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
// Redux
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk } from '../../../redux/thunks/authThunk';

// Styles
import Styles from './Styles';

// SVG Icons
import Google from '../../../assets/svg/Google.svg';
import Facebook from '../../../assets/svg/Facebook.svg';
import Finger from '../../../assets/svg/Finger.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Common Components
import Header from '../../../components/common/Header';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';
import SocialButton from '../../../components/common/SocialButton';

// Constants
import { STRINGS } from '../../../constants/Strings';
import { Colors } from '../../../constants/GloablStyle';
import { showSnackbar } from '../../../redux/slices/snackbarSlice';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { loading } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleLogin = async () => {
    if (!formData.email.trim() || !formData.password.trim()) {
      dispatch(
        showSnackbar({
          message: 'Please enter email and password.',
          type: 'error',
        }),
      );
      return;
    }

    const result = await dispatch(
      loginThunk({
        email: formData.email.trim(),
        password: formData.password,
      }),
    );

    if (loginThunk.fulfilled.match(result)) {
      dispatch(
        showSnackbar({
          message: 'Login Successful.',
          type: 'success',
        }),
      );

      navigation.navigate('Main');
    }

    if (loginThunk.rejected.match(result)) {
      dispatch(
        showSnackbar({
          message: result.payload || 'Login failed. Something went wrong.',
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
          {/* Header */}
          <Header title={STRINGS.Log_In} />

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
              placeholder={STRINGS.Email_Placeholder}
              keyboardType="email-address"
              autoCapitalize="none"
              value={formData.email}
              onChangeText={text => handleChange('email', text)}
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

            <TouchableOpacity onPress={() => navigation.navigate('SetPass')}>
              <Text style={Styles.forgotPassword}>Forget Password</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom Section */}
          <View style={Styles.bottomContainer}>
            <CustomButton
              text={loading ? 'Logging In...' : STRINGS.Log_In}
              onPress={handleLogin}
              disabled={loading}
            />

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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
