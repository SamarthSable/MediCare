import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { useDispatch } from 'react-redux';
import { ms, s, vs } from 'react-native-size-matters';

import SocialButton from '../common/SocialButton';

import Appointment from '../../assets/icons/Appointment.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';
import IVector from '../../assets/svg/IVector.svg';

import { FONTS } from '../../constants/Fonts';
import { Colors, CommonSizes } from '../../constants/GloablStyle';

import { toggleFavoriteThunk } from '../../redux/thunks/doctorThunk';
import { showSnackbar } from '../../redux/slices/snackbarSlice';

export default function DoctorFooter({ doctor, setDoctorInfo }) {
  const dispatch = useDispatch();

  const handleToggleFavorite = async () => {
    try {
      const updatedDoctor = await dispatch(
        toggleFavoriteThunk(doctor),
      ).unwrap();

      dispatch(
        showSnackbar({
          message: updatedDoctor.isFav
            ? 'Doctor added to favorites'
            : 'Doctor removed from favorites',
          type: 'success',
        }),
      );
    } catch (error) {
      dispatch(
        showSnackbar({
          message: 'Something went wrong',
          type: 'error',
        }),
      );
    }
  };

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
          iconHeight={CommonSizes.Icon_14.height}
          iconWidth={s(12)}
        />

        <SocialButton
          Icon={IVector}
          buttonStyle={Styles.buttonStyle}
          iconHeight={CommonSizes.Icon_12.height}
          iconWidth={CommonSizes.Icon_12.width}
        />

        <SocialButton
          Icon={QuestionMark}
          buttonStyle={Styles.buttonStyle}
          iconHeight={CommonSizes.Icon_14.height}
          iconWidth={s(12)}
        />

        <SocialButton
          Icon={Heart}
          buttonStyle={Styles.buttonStyle}
          iconHeight={CommonSizes.Icon_14.height}
          iconWidth={s(12)}
          iconColor={doctor.isFav ? Colors.Primary : undefined}
          onPress={handleToggleFavorite}
        />
      </View>
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: ms(5),
    gap: ms(10),
  },

  buttonContainer: {
    flexDirection: 'row',
    gap: ms(4),
  },

  buttonStyle: {
    backgroundColor: Colors.Background,
    height: CommonSizes.Icon_22.height,
    width: CommonSizes.Icon_22.width,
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
