import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/common/Header';
import DoctorCard from '../../components/doctor/DoctorCard';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import dayjs from 'dayjs';
import { Colors, FontSizes } from '../../constants/GloablStyle';
import { useSelector } from 'react-redux';
export default function AppointmentDetailScreen() {
  const route = useRoute();
  const { appointment, doctor, fromDetail } = route.params;
  const navigation = useNavigation();
  const {
    id,
    patientType,
    fullName,
    age,
    gender,
    problem,
    selectedDate,
    selectedTime,
    day,
    isCancelled,
  } = appointment;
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
            {!fromDetail && (
              <TouchableOpacity
                onPress={() => navigation.navigate('MakePayment')}
              >
                <View style={styles.circle}>
                  <Text style={styles.iconText}>✓</Text>
                </View>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CancelAppointment', {
                  doctor,
                  appointment,
                })
              }
            >
              <View style={styles.circle}>
                <Text style={styles.iconText}>✕</Text>
              </View>
            </TouchableOpacity>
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
    backgroundColor: Colors.Primary,
    marginVertical: vs(4),
  },
  appointmentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: vs(8),
  },

  dateBadge: {
    backgroundColor: Colors.Primary,
    borderRadius: ms(25),
    paddingHorizontal: 20,
    paddingVertical: 8,
  },

  dateBadgeText: {
    color: Colors.White,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.MEDIUM,
  },

  timeText: {
    color: Colors.Primary,
    marginTop: 8,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.MEDIUM,
  },

  iconContainer: {
    flexDirection: 'row',
  },

  circle: {
    width: 42,
    height: 42,
    borderRadius: ms(21),
    backgroundColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },

  iconText: {
    color: Colors.White,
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
    color: Colors.Black,
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.LIGHT,
  },

  value: {
    color: '#000',
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.MEDIUM,
  },

  problemContainer: {
    marginTop: vs(20),
  },

  problemTitle: {
    color: Colors.Text_Primary,
    fontSize: FontSizes.Body,
    fontFamily: FONTS.SEMIBOLD,
    marginBottom: vs(12),
  },

  problemText: {
    color: Colors.Text_Primary,
    fontSize: FontSizes.medium,
    lineHeight: 24,
    fontFamily: FONTS.REGULAR,
  },
});
