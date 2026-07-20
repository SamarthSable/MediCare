import { View, Text } from 'react-native';
import React from 'react';
import Styles from '../Auth/Styles';
import Eye from '../../assets/svg/Eye.svg';
import Google from '../../assets/svg/Google.svg';
import Facebook from '../../assets/svg/Facebook.svg';
import Finger from '../../assets/svg/Finger.svg';
import CustomButton from '../../components/common/CustomButton';
import Header from '../../components/common/Header';
import AppInput from '../../components/common/AppInput';
import SocialButton from '../../components/common/SocialButton';
import { STRINGS } from '../../constants/Strings';

export default function LoginScreen() {
  return (
    <View style={Styles.container}>
      <Header title={STRINGS.LOG_IN} />

      <View style={Styles.welcomeContainer}>
        <Text style={Styles.welcomeTitle}>Welcome</Text>

        <Text style={Styles.welcomeDescription}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>
      </View>

      <View style={Styles.formContainer}>
        <Text style={Styles.inputLabel}>Email or Mobile Number</Text>

        <AppInput
          placeholder={STRINGS.EMAIL_PLACEHOLDER}
          keyboardType="email-address"
        />

        <Text style={Styles.inputLabel}>Password</Text>

        <AppInput
          placeholder={STRINGS.PASSWORD}
          secureTextEntry
          rightIcon={<Eye />}
        />

        <Text style={Styles.forgotPassword}>Forget Password</Text>
      </View>

      <View style={Styles.bottomContainer}>
        <CustomButton text={STRINGS.LOG_IN} />

        <Text style={Styles.orText}>or sign up with</Text>

        <View style={Styles.socialContainer}>
          <SocialButton Icon={Google} />
          <SocialButton Icon={Facebook} />
          <SocialButton Icon={Finger} />
        </View>

        <Text style={Styles.signupText}>Don't have an account? Sign Up</Text>
      </View>
    </View>
  );
}
