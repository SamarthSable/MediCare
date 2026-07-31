import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ms, s, vs } from 'react-native-size-matters';

import Vector from '../../assets/svg/Vector.svg';

import { FONTS } from '../../constants/Fonts';
import SocialButton from '../common/SocialButton';
import Appointment from '../../assets/icons/Appointment';
import Message from '../../assets/svg/Message.svg';
import VideoCall from '../../assets/svg/VideoCall.svg';
import Call from '../../assets/svg/Call.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';
const AppointmentHeader = ({ varient }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Vector color={'#2260FF'} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.scheduleBtn}>
          <Appointment color="#fff" width={16} height={16} />
          <Text style={styles.scheduleText}>Schedule</Text>
        </TouchableOpacity>
        <SocialButton
          Icon={Call}
          iconHeight={vs(14)}
          iconWidth={s(14)}
          buttonStyle={styles.buttonStyle}
        />
        <SocialButton
          Icon={VideoCall}
          iconHeight={vs(14)}
          iconWidth={s(14)}
          buttonStyle={styles.buttonStyle}
        />
        <SocialButton
          Icon={Message}
          iconHeight={vs(14)}
          iconWidth={s(14)}
          buttonStyle={styles.buttonStyle}
        />
      </View>

      <View style={styles.btnContainer}>
        <SocialButton
          Icon={QuestionMark}
          iconHeight={vs(12)}
          iconWidth={s(12)}
          buttonStyle={styles.leftbuttonStyle}
        />
        <SocialButton
          Icon={Heart}
          iconHeight={vs(12)}
          iconWidth={s(12)}
          iconColor={'#2260FF'}
          buttonStyle={styles.leftbuttonStyle}
        />
      </View>
    </View>
  );
};

export default AppointmentHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ms(24),
    paddingVertical: vs(14),
  },
  leftContainer: {
    flexDirection: 'row',
    gap: 2,
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: ms(24),
    fontFamily: FONTS.SEMIBOLD,
    color: '#2260FF',
  },
  buttonStyle: {
    height: vs(20),
    width: s(22),
    alignSelf: 'center',
    backgroundColor: '#2260FF',
  },
  leftbuttonStyle: {
    height: vs(22),
    width: s(22),
    alignSelf: 'center',
    // backgroundColor: '#2260FF',
  },
  btnContainer: {
    flexDirection: 'row',
    gap: ms(4),
  },
  scheduleBtn: {
    backgroundColor: '#2260FF',
    borderRadius: ms(20),
    paddingHorizontal: ms(18),
    paddingVertical: vs(4),
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(4),
    marginLeft: 10,
  },

  scheduleText: {
    color: '#fff',
    fontFamily: FONTS.LIGHT,
    fontSize: ms(12),
  },
});
