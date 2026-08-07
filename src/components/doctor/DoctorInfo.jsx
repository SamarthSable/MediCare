import React from 'react';

import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import DoctorInfoCard from '../doctor/DoctorInfoCard';
import { useSelector } from 'react-redux';
import CalanderCard from '../appointment/CalanderCard';
import {
  Colors,
  FontSizes,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';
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

    paddingHorizontal: Spacing.xl,
  },

  scrollContent: {
    paddingBottom: VerticalSpacing.huge,
  },

  section: {
    marginTop: vs(22),
  },

  sectionTitle: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Small,
    marginBottom: vs(2),
  },

  sectionText: {
    color: Colors.Text_Primary,
    fontFamily: FONTS.LIGHT,
    fontSize: FontSizes.Tiny,
    lineHeight: ms(12),
  },
});
