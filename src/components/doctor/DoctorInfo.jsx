import React from 'react';

import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import DoctorInfoCard from '../doctor/DoctorInfoCard';
import { useSelector } from 'react-redux';
import CalanderCard from '../appointment/CalanderCard';
export default function DoctorInfo({ doctor, onBack }) {
  const { isScheduling } = useSelector(state => state.appointment);
  return (
    <View style={Styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={Styles.scrollContent}
      >
        {/* DoctorInfoCard */}
        <DoctorInfoCard doctor={doctor} />

        {/* Profile */}
        <View style={Styles.section}>
          <Text style={Styles.sectionTitle}>Profile</Text>

          <Text style={Styles.sectionText}>{doctor.profile}</Text>
        </View>
        {/* Career Path */}
        {isScheduling ? (
          <CalanderCard doctor={doctor} />
        ) : (
          <>
            <View style={Styles.section}>
              <Text style={Styles.sectionTitle}>Career Path</Text>

              <Text style={Styles.sectionText}>{doctor.careerpath}</Text>
            </View>
            {/* Highlights */}
            <View style={Styles.section}>
              <Text style={Styles.sectionTitle}>Highlights</Text>

              <Text style={Styles.sectionText}>{doctor.highlights}</Text>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,

    paddingHorizontal: ms(15),
  },

  scrollContent: {
    paddingBottom: vs(30),
  },

  section: {
    marginTop: vs(22),
  },

  sectionTitle: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(14),
    marginBottom: vs(2),
  },

  sectionText: {
    color: '#444',
    fontFamily: FONTS.LIGHT,
    fontSize: ms(12),
    lineHeight: ms(12),
  },
});
