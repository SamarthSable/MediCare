import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { ms, s, vs } from 'react-native-size-matters';
import { useDispatch } from 'react-redux';

import Star from '../../assets/svg/Star.svg';
import Chat from '../../assets/svg/Chat.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';

import ProfessionalHeader from '../doctor/ProfessionalHeader';
import FavoriteFooter from '../doctor/FavoriteFooter';
import DoctorFooter from '../doctor/DoctorFooter';

import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes } from '../../constants/GloablStyle';

import { toggleFavoriteThunk } from '../../redux/thunks/doctorThunk';
import { showSnackbar } from '../../redux/slices/snackbarSlice';

export default function DoctorCard({ doctor, varient, setDoctorInfo }) {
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
    <View style={styles.container}>
      <Image source={{ uri: doctor.avatar }} style={styles.image} />

      <View style={styles.content}>
        {(varient === 'Rating' || varient === 'Favorite') && (
          <ProfessionalHeader doctor={doctor} varient={varient} />
        )}

        <View
          style={[
            styles.info,
            ['Doctor', 'Male', 'Female'].includes(varient) && {
              backgroundColor: Colors.Primary_Light,
            },
          ]}
        >
          <View>
            <Text style={styles.name}>{doctor.name}</Text>
            <Text style={styles.dept}>{doctor.department}</Text>
          </View>

          {varient === 'Favorite' && (
            <TouchableOpacity onPress={handleToggleFavorite}>
              <Heart
                color={Colors.Primary}
                fill={Colors.Primary}
                height={18}
                width={18}
              />
            </TouchableOpacity>
          )}
        </View>

        {varient === 'Home' && (
          <View style={styles.bottomRow}>
            <View style={styles.ratingRow}>
              <View style={styles.badge}>
                <Star color={Colors.Primary} />
                <Text style={styles.badgeText}>
                  {doctor.ratings.toFixed(1)}
                </Text>
              </View>

              <View style={styles.badge}>
                <Chat color={Colors.Primary} />
                <Text style={styles.badgeText}>{doctor.comments}</Text>
              </View>
            </View>

            <View style={styles.iconRow}>
              <View style={styles.iconCircle}>
                <QuestionMark />
              </View>

              <TouchableOpacity
                style={styles.iconCircle}
                onPress={handleToggleFavorite}
              >
                <Heart
                  color={Colors.Primary}
                  fill={doctor.isFav ? Colors.Primary : Colors.White}
                />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {varient === 'Favorite' && <FavoriteFooter />}

        {(varient === 'Doctor' ||
          varient === 'Male' ||
          varient === 'Female' ||
          varient === 'Rating') && (
          <DoctorFooter doctor={doctor} setDoctorInfo={setDoctorInfo} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.Primary_Light,
    padding: ms(10),
    borderRadius: ms(17),
    width: '85%',
    gap: s(15),
    alignSelf: 'center',
    marginVertical: vs(10),
  },

  image: {
    width: s(58),
    height: vs(50),
    resizeMode: 'cover',
    borderRadius: ms(40),
    alignSelf: 'center',
  },

  content: {
    flex: 1,
  },

  info: {
    backgroundColor: Colors.Background,
    padding: ms(8),
    borderRadius: ms(17),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Small,
  },

  dept: {
    fontFamily: FONTS.LIGHT,
    fontSize: FontSizes.Tiny,
    color: Colors.Text_Primary,
    marginTop: 0,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: vs(2),
  },

  ratingRow: {
    flexDirection: 'row',
    gap: ms(8),
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    backgroundColor: Colors.Background,
    paddingHorizontal: ms(4),
    paddingVertical: vs(2),
    borderRadius: ms(20),
  },

  badgeText: {
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.LIGHT,
    color: Colors.Text_Primary,
  },

  iconRow: {
    flexDirection: 'row',
    gap: ms(8),
  },

  iconCircle: {
    width: ms(20),
    height: ms(20),
    borderRadius: ms(15),
    backgroundColor: Colors.Background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
