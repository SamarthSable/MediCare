import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import SocialButton from '../common/SocialButton';
import Appointment from '../../assets/icons/Appointment.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';
import IVector from '../../assets/svg/IVector.svg';
import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { toggleFavoriteThunk } from '../../redux/thunks/doctorThunk';
import { useDispatch } from 'react-redux';
import { Colors } from '../../constants/GloablStyle';

export default function DoctorFooter({ doctor, setDoctorInfo }) {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  return (
    <View style={Styles.container}>
      <TouchableOpacity
        style={Styles.infoContainer}
        onPress={() => setDoctorInfo(doctor)}
      >
        <Text style={Styles.info}>Info</Text>
      </TouchableOpacity>

      <View style={Styles.buttonContainer}>
        <SocialButton
          Icon={Appointment}
          buttonStyle={Styles.buttonStyle}
          iconHeight={vs(14)}
          iconWidth={s(12)}
        />

        <SocialButton
          Icon={IVector}
          buttonStyle={Styles.buttonStyle}
          iconHeight={vs(12)}
          iconWidth={s(12)}
        />

        <SocialButton
          Icon={QuestionMark}
          buttonStyle={Styles.buttonStyle}
          iconHeight={vs(14)}
          iconWidth={s(12)}
        />

        <SocialButton
          Icon={Heart}
          buttonStyle={Styles.buttonStyle}
          iconHeight={vs(14)}
          iconWidth={s(12)}
          iconColor={doctor.isFav ? Colors.Primary : ''}
          onPress={() => dispatch(toggleFavoriteThunk(doctor))}
        />
      </View>
    </View>
  );
}
const Styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(10),
    marginTop: ms(5),
    justifyContent: 'space-between',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: ms(4),
  },
  buttonStyle: {
    backgroundColor: Colors.Background,
    height: vs(22),
    width: s(22),
  },
  infoContainer: {
    backgroundColor: Colors.Primary,
    width: s(46),
    height: vs(22),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: ms(20),
  },
  info: {
    color: Colors.White,
    fontFamily: FONTS.REGULAR,
  },
});
