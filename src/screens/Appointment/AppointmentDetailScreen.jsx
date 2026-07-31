import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/common/Header';
import DoctorCard from '../../components/doctor/DoctorCard';
import { useRoute } from '@react-navigation/native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import dayjs from 'dayjs';
import Colors from '../../constants/GloablStyle';
export default function AppointmentDetailScreen() {
  const route = useRoute();
  const {
    doctor,
    patientType,
    fullName,
    age,
    gender,
    problem,
    selectedDate,
    selectedTime,
    day,
  } = route.params;
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header title={'Your Appointment'} />
      <View style={styles.container}>
        <View style={styles.docContainer}>
          <DoctorCard doctor={doctor} varient={'Home'} />
        </View>

        <View style={styles.divider} />
        {/* Appointment Date & Time */}

        <View style={styles.appointmentContainer}>
          <View>
            <View style={styles.dateBadge}>
              <Text style={styles.dateBadgeText}>{day}</Text>
            </View>

            <Text style={styles.timeText}>
              {dayjs(selectedDate).format('ddd').toUpperCase()}, {selectedTime}
            </Text>
          </View>

          <View style={styles.iconContainer}>
            <View style={styles.circle}>
              <Text style={styles.iconText}>✓</Text>
            </View>

            <View style={styles.circle}>
              <Text style={styles.iconText}>✕</Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Patient Details */}

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Booking For</Text>
            <Text style={styles.value}>{patientType}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>{fullName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Age</Text>
            <Text style={styles.value}>{age}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Gender</Text>
            <Text style={styles.value}>{gender}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Problem */}

        <View style={styles.problemContainer}>
          <Text style={styles.problemTitle}>Problem</Text>

          <Text style={styles.problemText}>{problem}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: ms(30),
  },
  docContainer: {
    marginHorizontal: -ms(20),
  },
  divider: {
    height: 1,
    backgroundColor: Colors.PRIMARY,
    marginVertical: vs(4),
  },
  appointmentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: vs(8),
  },

  dateBadge: {
    backgroundColor: Colors.PRIMARY,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },

  dateBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: FONTS.MEDIUM,
  },

  timeText: {
    color: Colors.PRIMARY,
    marginTop: 8,
    fontSize: 15,
    fontFamily: FONTS.MEDIUM,
  },

  iconContainer: {
    flexDirection: 'row',
  },

  circle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },

  iconText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  detailsContainer: {
    // marginVertical: vs(20),
    paddingVertical: ms(20),
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vs(6),
    paddingHorizontal: ms(20),
  },

  label: {
    color: '#0000',
    fontSize: 12,
    fontFamily: FONTS.LIGHT,
  },

  value: {
    color: '#000',
    fontSize: 12,
    fontFamily: FONTS.MEDIUM,
  },

  problemContainer: {
    marginTop: vs(20),
  },

  problemTitle: {
    color: '#333',
    fontSize: 18,
    fontFamily: FONTS.SEMIBOLD,
    marginBottom: vs(12),
  },

  problemText: {
    color: '#444',
    fontSize: 16,
    lineHeight: 24,
    fontFamily: FONTS.REGULAR,
  },
});
