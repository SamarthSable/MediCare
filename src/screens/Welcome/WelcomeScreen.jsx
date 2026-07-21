import { View, Text } from 'react-native';
import React from 'react';
import Styles from './Styles';
import WelLogo from '../../assets/svg/WelLogo';
import { STRINGS } from '../../constants/Strings';
import { ms, vs } from 'react-native-size-matters';
import CustomButton from '../../components/common/CustomButton';
export default function WelcomeScreen({ navigation }) {
  return (
    <View style={Styles.container}>
      <View style={Styles.contentContainer}>
        <WelLogo width={ms(130)} height={ms(130)} style={Styles.logo} />
        <Text style={Styles.title}>{STRINGS.SplashTitle1}</Text>
        <Text style={Styles.title}>{STRINGS.SplashTitle2}</Text>
        <Text style={Styles.subtitle}>{STRINGS.SplashSubTitle}</Text>
        <Text style={Styles.para}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.{' '}
        </Text>
      </View>

      <View style={Styles.buttonContainer}>
        <CustomButton
          text={STRINGS.LOG_IN}
          onPress={() => navigation.navigate('Login')}
        />

        <CustomButton
          text={STRINGS.SIGN_UP}
          buttonStyle={Styles.secondaryButton}
          textStyle={Styles.secondaryText}
          onPress={() => navigation.navigate('SignUp')}
        />
      </View>
    </View>
  );
}
