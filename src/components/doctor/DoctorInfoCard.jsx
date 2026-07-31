import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { ms, s, vs } from 'react-native-size-matters';
import Star from '../../assets/svg/Star.svg';
import Chat from '../../assets/svg/Chat.svg';
import Heart from '../../assets/svg/Heart.svg';
import QuestionMark from '../../assets/svg/QuestionMark.svg';
import Appointment from '../../assets/icons/Appointment.svg';
import Professional from '../../assets/svg/Professional.svg';
import { FONTS } from '../../constants/Fonts';
import { useDispatch, useSelector } from 'react-redux';

import { startScheduling } from '../../redux/slices/appointmentSlice';
export default function DoctorInfoCard({ doctor }) {
  const { isScheduling } = useSelector(state => state.appointment);
  const dispatch = useDispatch();
  return (
    <View style={Styles.card}>
      <View style={Styles.topRow}>
        <Image source={{ uri: doctor.avatar }} style={Styles.image} />

        <View style={Styles.rightContainer}>
          {/* Experience */}
          <View style={Styles.experienceCard}>
            <View style={[Styles.iconCircle, { backgroundColor: '#CAD6FF' }]}>
              <Professional width={16} height={16} color="#2260FF" />
            </View>
            <View>
              <Text style={Styles.expNumber}>{doctor.experience} years</Text>

              <Text style={Styles.expText}>experience</Text>
            </View>
          </View>

          {/* Focus */}
          <View style={Styles.focusCard}>
            <Text style={Styles.focusTitle}>
              Focus:<Text style={Styles.focusText}>{doctor.focus}</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* Name */}
      <View style={Styles.nameCard}>
        <Text style={Styles.name}>{doctor.name}</Text>

        <Text style={Styles.department}>{doctor.department}</Text>
      </View>

      {/* Rating */}
      <View style={Styles.infoRow}>
        <View style={Styles.badge}>
          <Star color="#2260FF" fill="#2260ff" />
          <Text style={Styles.badgeText}>{doctor.ratings.toFixed(1)}</Text>
        </View>

        <View style={Styles.badge}>
          <Chat color="#2260FF" />
          <Text style={Styles.badgeText}>{doctor.comments}</Text>
        </View>

        <View style={[Styles.badge, Styles.timeBadge]}>
          <Appointment color="#2260FF" />

          <Text style={Styles.badgeText}>{doctor.availabilitytime}</Text>
        </View>
      </View>
      {/* Footer */}
      {!isScheduling && (
        <View style={Styles.footer}>
          <TouchableOpacity
            style={Styles.scheduleBtn}
            onPress={() => dispatch(startScheduling())}
          >
            <Appointment color="#fff" width={16} height={16} />
            <Text style={Styles.scheduleText}>Schedule</Text>
          </TouchableOpacity>

          <View style={Styles.iconRow}>
            <TouchableOpacity style={Styles.iconCircle}>
              <Text style={Styles.iconText}>i</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.iconCircle}>
              <QuestionMark />
            </TouchableOpacity>

            <TouchableOpacity style={Styles.iconCircle}>
              <Star color="#2260FF" />
            </TouchableOpacity>

            <TouchableOpacity style={Styles.iconCircle}>
              <Heart color="#2260FF" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const Styles = StyleSheet.create({
  card: {
    backgroundColor: '#CAD6FF',
    borderRadius: ms(22),
    padding: ms(15),
    marginTop: vs(10),
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  image: {
    width: s(115),
    height: s(115),
    borderRadius: s(60),
    alignSelf: 'center',
  },

  rightContainer: {
    flex: 1,
    marginLeft: ms(10),
  },

  experienceCard: {
    backgroundColor: '#2260FF',
    borderRadius: ms(20),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(10),
    paddingVertical: vs(6),
    gap: ms(8),
  },

  expNumber: {
    color: '#fff',
    fontFamily: FONTS.SEMIBOLD,
    fontSize: ms(13),
  },

  expText: {
    color: '#fff',
    fontFamily: FONTS.REGULAR,
    fontSize: ms(10),
  },

  focusCard: {
    backgroundColor: '#2260FF',
    borderRadius: ms(20),
    marginTop: vs(2),
    padding: ms(12),
  },

  focusTitle: {
    color: '#fff',
    fontFamily: FONTS.SEMIBOLD,
    fontSize: ms(13),
    marginBottom: vs(4),
  },

  focusText: {
    color: '#fff',
    fontFamily: FONTS.LIGHT,
    fontSize: ms(12),

    lineHeight: ms(12),
  },

  nameCard: {
    backgroundColor: '#fff',
    borderRadius: ms(18),
    alignItems: 'center',
    paddingVertical: vs(2),
    marginTop: vs(15),
  },

  name: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(15),
  },

  department: {
    color: '#666',
    fontFamily: FONTS.LIGHT,
    fontSize: ms(13),
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vs(10),
    justifyContent: 'space-between',
    gap: 3,
  },

  badge: {
    backgroundColor: '#fff',
    borderRadius: ms(20),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(8),
    paddingVertical: vs(4),
    gap: ms(4),
  },

  badgeText: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(11),
  },

  timeBadge: {
    flex: 1,
    marginLeft: ms(8),
  },

  footer: {
    marginTop: vs(12),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  scheduleBtn: {
    backgroundColor: '#2260FF',
    borderRadius: ms(20),
    paddingHorizontal: ms(18),
    paddingVertical: vs(4),
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(4),
  },

  scheduleText: {
    color: '#fff',
    fontFamily: FONTS.LIGHT,
    fontSize: ms(12),
  },

  iconRow: {
    flexDirection: 'row',
    gap: ms(8),
  },

  iconCircle: {
    width: ms(21),
    height: ms(21),
    borderRadius: ms(14),
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconText: {
    color: '#2260FF',
    fontSize: ms(14),
    fontFamily: FONTS.BOLD,
  },
});
