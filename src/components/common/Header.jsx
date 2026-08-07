import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ms, s, vs } from 'react-native-size-matters';
import Search from '../../assets/icons/Search.svg';
import Filter from '../../assets/svg/Filter.svg';
import Vector from '../../assets/svg/Vector.svg';
import Settings from '../../assets/icons/Settings.svg';
import { FONTS } from '../../constants/Fonts';
import SocialButton from './SocialButton';
import Call from '../../assets/svg/Call.svg';
import VideoCall from '../../assets/svg/VideoCall.svg';
import { Colors, FontSizes, CommonSizes } from '../../constants/GloablStyle';
const Header = ({ title, color, varient, vectorColor }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backVector}
      >
        <Vector color={vectorColor ? vectorColor : Colors.Primary} />
      </TouchableOpacity>

      <Text style={[styles.title, color]}>{title}</Text>
      {varient === 'doctor' && (
        <View style={styles.btnContainer}>
          <SocialButton
            Icon={Search}
            iconHeight={CommonSizes.Icon_12.height}
            iconWidth={CommonSizes.Icon_12.width}
            buttonStyle={styles.buttonStyle}
          />
          <SocialButton
            Icon={Filter}
            iconHeight={CommonSizes.Icon_12.height}
            iconWidth={CommonSizes.Icon_12.width}
            buttonStyle={styles.buttonStyle}
          />
        </View>
      )}
      {varient === 'Profile' && (
        <SocialButton
          Icon={Settings}
          iconHeight={vs(18)}
          iconWidth={s(18)}
          buttonStyle={styles.buttonStyle}
          onPress={() => navigation.navigate('Settings')}
        />
      )}
      {varient === 'Chat' && (
        <View style={styles.btnContainer}>
          <SocialButton
            Icon={Call}
            iconHeight={CommonSizes.Icon_12.height}
            iconWidth={CommonSizes.Icon_12.width}
            buttonStyle={styles.buttonStyle}
          />
          <SocialButton
            Icon={VideoCall}
            iconHeight={CommonSizes.Icon_12.height}
            iconWidth={CommonSizes.Icon_12.width}
            buttonStyle={styles.buttonStyle}
          />
        </View>
      )}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: ms(24),
    paddingVertical: vs(14),
  },
  backVector: {
    height: ms(30),
    width: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50%',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: FontSizes.Heading_Medium,
    fontFamily: FONTS.SEMIBOLD,
    color: Colors.Primary,
  },
  buttonStyle: {
    height: CommonSizes.Icon_22.height,
    width: CommonSizes.Icon_22.width,
    alignSelf: 'center',
  },
  btnContainer: {
    flexDirection: 'row',
    gap: ms(4),
  },
});
