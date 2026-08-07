import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import Logo from '../../assets/svg/logo.svg';
import { STRINGS } from '../../constants/Strings';
import { FONTS } from '../../constants/Fonts';
import { s, ms } from 'react-native-size-matters';
import { Colors, FontSizes, Spacing } from '../../constants/GloablStyle';
const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {}, 2000);

    return () => clearTimeout(timer); // Cleanup
  }, [navigation]);
  return (
    <View style={styles.container}>
      <Logo width={ms(130)} height={ms(130)} style={styles.logo} />
      <Text style={styles.SplashTitle}>{STRINGS.SplashTitle1}</Text>
      <Text style={styles.SplashTitle}>{STRINGS.SplashTitle2}</Text>
      <Text style={styles.SplashSubTitle}>{STRINGS.SplashSubTitle}</Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    margin: Spacing.xxl,
  },
  SplashTitle: {
    fontFamily: FONTS.THIN,
    color: Colors.White,
    fontSize: FontSizes.Heading_Large,
    // width: s(142),
    // height: vs(42),
    lineHeight: ms(40),
    textAlign: 'center',
    padding: 0,
    margin: 0,
  },
  SplashSubTitle: {
    fontFamily: FONTS.SEMIBOLD,
    color: Colors.White,
    fontSize: FontSizes.Tiny,
    marginTop: Spacing.lg,
    width: s(142),
    textAlign: 'center',
  },
});
