import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { ms, s, vs } from 'react-native-size-matters';

import Star from '../../assets/svg/Star.svg';
import Chat from '../../assets/svg/Chat.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';
import ProfessionalHeader from '../doctor/ProfessionalHeader';
import FavoriteFooter from '../doctor/FavoriteFooter';
import DoctorFooter from '../doctor/DoctorFooter';
import { FONTS } from '../../constants/Fonts';
import { toggleFavoriteThunk } from '../../redux/thunks/doctorThunk';
import { useDispatch } from 'react-redux';
export default function DoctorCard({ doctor, varient, setDoctorInfo }) {
  const dispatch = useDispatch();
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
              backgroundColor: '#CAD6FF',
            },
          ]}
        >
          <View>
            <Text style={styles.name}>{doctor.name}</Text>
            <Text style={styles.dept}>{doctor.department}</Text>
          </View>
          {varient === 'Favorite' && (
            <TouchableOpacity
              onPress={() => dispatch(toggleFavoriteThunk(doctor))}
            >
              <Heart color="#2260FF" fill="#2260FF" height={18} width={18} />
            </TouchableOpacity>
          )}
        </View>
        {varient === 'Home' && (
          <View style={styles.bottomRow}>
            <View style={styles.ratingRow}>
              <View style={styles.badge}>
                <Star color="#2260FF" />
                <Text style={styles.badgeText}>
                  {doctor.ratings.toFixed(1)}
                </Text>
              </View>

              <View style={styles.badge}>
                <Chat color="#2260FF" />
                <Text style={styles.badgeText}>{doctor.comments}</Text>
              </View>
            </View>
            <View style={styles.iconRow}>
              <View style={styles.iconCircle}>
                <QuestionMark />
              </View>

              <TouchableOpacity
                style={styles.iconCircle}
                onPress={() => dispatch(toggleFavoriteThunk(doctor))}
              >
                <Heart
                  color="#2260FF"
                  fill={doctor.isFav ? '#2260FF' : '#FFFFFF'}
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
    backgroundColor: '#CAD6FF',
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
    backgroundColor: '#fff',
    padding: ms(8),
    borderRadius: ms(17),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(14),
  },

  dept: {
    fontFamily: FONTS.LIGHT,
    fontSize: ms(12),
    color: '#666',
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
    backgroundColor: '#fff',
    paddingHorizontal: ms(4),
    paddingVertical: vs(2),
    borderRadius: ms(20),
  },

  badgeText: {
    fontSize: ms(12),
    fontFamily: FONTS.LIGHT,
    color: '#000',
  },

  iconRow: {
    flexDirection: 'row',
    gap: ms(8),
  },

  iconCircle: {
    width: ms(20),
    height: ms(20),
    borderRadius: ms(15),
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
