import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import dayjs from 'dayjs';
import { ms, s, vs } from 'react-native-size-matters';
import { useNavigation, useRoute } from '@react-navigation/native';

import AppointmentHeader from '../../components/appointment/ApointmentHeader';
import { FONTS } from '../../constants/Fonts';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontSizes } from '../../constants/GloablStyle';
import { useDispatch, useSelector } from 'react-redux';
import { createAppointmentThunk } from '../../redux/thunks/appointmentThunk';
import { showSnackbar } from '../../redux/slices/snackbarSlice';
export default function ScheduleScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [selectedDate, setSelectedDate] = useState(route.params.selectedDate);
  const doctor = route.params.doctor;
  const dates = [];
  const { appointments } = useSelector(state => state.appointment);
  // Slots For Crrent Doctor
  const bookedSlots = useMemo(() => {
    return appointments
      .filter(
        item =>
          item.doctorId === doctor.id &&
          item.selectedDate === selectedDate &&
          !item.isCancelled,
      )
      .map(item => item.selectedTime);
  }, [appointments, doctor.id, selectedDate]);

  // Checks For past slots to disable Booking
  // Converts the displayed AM/PM time into a Date so past slots can be disabled for the selected day.
  const isPastSlot = time => {
    const [timePart, meridian] = time.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);

    if (meridian === 'PM' && hours !== 12) hours += 12;
    if (meridian === 'AM' && hours === 12) hours = 0;

    const slotDateTime = new Date(selectedDate);
    slotDateTime.setHours(hours, minutes, 0, 0);

    return slotDateTime.getTime() < Date.now();
  };
  for (let i = -2; i <= 3; i++) {
    dates.push(dayjs(selectedDate).add(i, 'day'));
  }

  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const timeSlots = [
    '9:00 AM',
    '9:30 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '12:30 PM',
    '1:00 PM',
    '1:30 PM',
    '2:00 PM',
    '2:30 PM',
    '3:00 PM',
    '3:30 PM',
    '4:00 PM',
  ];
  const [patientType, setPatientType] = useState('Another Person');

  const [fullName, setFullName] = useState(null);
  const [age, setAge] = useState(null);
  const [gender, setGender] = useState('Female');
  const [problem, setProblem] = useState('');
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const handleAppointment = async () => {
    // Full Name Validation
    if (!fullName || fullName.trim().length < 3) {
      dispatch(
        showSnackbar({
          message: 'Please enter your full name .',
          type: 'warning',
        }),
      );
      return;
    }

    // Age Validation
    if (!age || isNaN(age)) {
      dispatch(
        showSnackbar({
          message: 'Please enter a valid age.',
          type: 'warning',
        }),
      );
      return;
    }

    const ageNumber = Number(age);

    if (ageNumber <= 0 || ageNumber > 120) {
      dispatch(
        showSnackbar({
          message: 'Age must be between 1 and 120 years.',
          type: 'warning',
        }),
      );
      return;
    }

    // Problem Validation
    if (!problem.trim()) {
      dispatch(
        showSnackbar({
          message: 'Please describe your health problem.',
          type: 'warning',
        }),
      );
      return;
    }

    // Time Slot Validation
    if (bookedSlots.includes(selectedTime)) {
      dispatch(
        showSnackbar({
          message:
            'This time slot has already been booked. Please choose another one.',
          type: 'error',
        }),
      );
      return;
    }

    const appointment = {
      userId: user.id,
      doctorId: doctor.id,
      patientType,
      fullName: fullName.trim(),
      age: ageNumber,
      gender,
      problem: problem.trim(),
      day: dayjs(selectedDate).format('MMM D, YYYY'),
      selectedDate,
      selectedTime,
      isCancelled: false,
    };

    try {
      await dispatch(createAppointmentThunk(appointment)).unwrap();

      dispatch(
        showSnackbar({
          message: 'Appointment booked successfully!',
          type: 'success',
        }),
      );

      navigation.navigate('AppointmentDetail', {
        appointment,
        doctor,
      });
    } catch (error) {
      dispatch(
        showSnackbar({
          message:
            typeof error === 'string'
              ? error
              : error?.message || 'Something went wrong. Please try again.',
          type: 'error',
        }),
      );
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <AppointmentHeader />
          <View style={styles.calendarContainer}>
            <Text style={styles.monthText}>
              {dayjs(selectedDate).format('MMMM YYYY')}
            </Text>

            <View style={styles.dateRow}>
              {dates.map(item => {
                const active = item.format('YYYY-MM-DD') === selectedDate;

                return (
                  <TouchableOpacity
                    key={item.format()}
                    onPress={() => setSelectedDate(item.format('YYYY-MM-DD'))}
                    style={[styles.dateCard, active && styles.activeDateCard]}
                  >
                    <Text
                      style={[styles.dayNumber, active && styles.activeText]}
                    >
                      {item.format('DD')}
                    </Text>
                    <Text style={[styles.dayName, active && styles.activeText]}>
                      {item.format('ddd').toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
          {/* Available Time */}

          <Text style={styles.sectionTitle}>Available Time</Text>

          <View style={styles.timeContainer}>
            {timeSlots.map(item => {
              const active = selectedTime === item;
              const booked = bookedSlots.includes(item);
              const past = isPastSlot(item);
              const disabled = booked || past;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  disabled={disabled}
                  style={[
                    styles.timeChip,
                    active && styles.activeTimeChip,
                    disabled && styles.bookedTimeChip,
                  ]}
                  onPress={() => setSelectedTime(item)}
                >
                  <Text
                    style={[
                      styles.timeText,
                      active && styles.activeTimeText,
                      disabled && styles.bookedTimeText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Divider */}

          <View style={styles.divider} />

          {/* Patient Details */}

          <Text style={styles.sectionTitle}>Patient Details</Text>

          {/* Patient Type */}

          <View style={styles.patientTypeContainer}>
            {['Yourself', 'Another Person'].map(item => {
              const active = patientType === item;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  onPress={() => setPatientType(item)}
                  style={[
                    styles.patientTypeBtn,
                    active && styles.activePatientBtn,
                  ]}
                >
                  <Text
                    style={[
                      styles.patientTypeText,
                      active && styles.activePatientText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Full Name */}

          <Text style={styles.label}>Full Name</Text>

          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter Full Name"
            placeholderTextColor={Colors.Text_Secondary}
            style={styles.input}
          />

          {/* Age */}

          <Text style={styles.label}>Age</Text>

          <TextInput
            value={age}
            onChangeText={setAge}
            keyboardType="number-pad"
            placeholder="Age"
            placeholderTextColor={Colors.Text_Secondary}
            style={styles.input}
          />

          {/* Divider */}

          <View style={styles.divider} />

          {/* Gender */}

          <Text style={styles.label}>Gender</Text>

          <View style={styles.genderContainer}>
            {['Male', 'Female', 'Other'].map(item => {
              const active = gender === item;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  style={[styles.genderBtn, active && styles.activeGenderBtn]}
                  onPress={() => setGender(item)}
                >
                  <Text
                    style={[
                      styles.genderText,
                      active && styles.activeGenderText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.divider} />

          {/* Problem */}

          <Text style={styles.label}>Describe your problem</Text>

          <TextInput
            multiline
            value={problem}
            onChangeText={setProblem}
            placeholder="Enter Your Problem Here..."
            placeholderTextColor={Colors.Text_Primary}
            textAlignVertical="top"
            style={styles.problemInput}
          />

          {/* Book Button */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.bookBtn}
            onPress={() => handleAppointment()}
          >
            <Text style={styles.bookBtnText}>Book Appointment</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  calendarContainer: {
    backgroundColor: Colors.Primary_Light,

    marginHorizontal: -ms(24),
    paddingHorizontal: ms(24),
    marginBottom: ms(14),
    paddingTop: vs(6),
    paddingBottom: vs(16),
  },

  monthText: {
    textAlign: 'left',
    color: Colors.Primary,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.MEDIUM,
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vs(8),
  },

  dateCard: {
    backgroundColor: Colors.Background,
    width: ms(46),
    height: ms(72),
    borderRadius: ms(22),
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeDateCard: {
    backgroundColor: Colors.Primary,
  },

  dayName: {
    color: Colors.Primary,
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.REGULAR,
  },

  dayNumber: {
    color: Colors.Primary,
    fontSize: FontSizes.Body,
    fontFamily: FONTS.SEMIBOLD,
    marginTop: vs(4),
  },

  activeText: {
    color: Colors.White,
  },

  content: {
    paddingHorizontal: ms(24),
    paddingBottom: vs(40),
  },

  sectionTitle: {
    marginBottom: vs(4),

    color: Colors.Primary,

    fontSize: FontSizes.Small,

    fontFamily: FONTS.MEDIUM,
  },

  timeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  timeChip: {
    width: s(55),
    height: vs(24),

    borderRadius: ms(18),

    backgroundColor: Colors.Input_Background,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: vs(4),
  },

  activeTimeChip: {
    backgroundColor: Colors.Primary,
  },

  timeText: {
    color: Colors.Text_Secondary,

    fontSize: FontSizes.Tiny,

    fontFamily: FONTS.LIGHT,
  },

  activeTimeText: {
    color: Colors.White,
    fontFamily: FONTS.LIGHT,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.Primary,
    marginVertical: vs(4),
  },

  patientTypeContainer: {
    flexDirection: 'row',
    marginBottom: vs(6),
  },

  patientTypeBtn: {
    borderWidth: 1,
    borderColor: Colors.Primary,

    borderRadius: ms(20),

    paddingHorizontal: ms(18),

    marginRight: ms(10),

    backgroundColor: Colors.White,
  },

  activePatientBtn: {
    backgroundColor: Colors.Primary,
  },

  patientTypeText: {
    color: Colors.Text_Secondary,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.LIGHT,
    textAlign: 'center',
  },

  activePatientText: {
    color: Colors.White,
  },

  label: {
    color: Colors.Text_Primary,
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.LIGHT,
    marginBottom: vs(4),
  },

  input: {
    width: '100%',
    height: vs(35),

    backgroundColor: Colors.Input_Background,

    borderRadius: ms(16),

    paddingHorizontal: ms(16),

    color: Colors.Primary,

    fontSize: FontSizes.medium,

    fontFamily: FONTS.MEDIUM,

    marginBottom: vs(8),
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vs(18),
  },

  genderBtn: {
    width: '30%',
    height: vs(18),

    borderWidth: 1,
    borderColor: Colors.Primary,

    borderRadius: ms(18),

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: Colors.White,
  },

  activeGenderBtn: {
    backgroundColor: Colors.Primary,
  },

  genderText: {
    color: Colors.Text_Secondary,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.LIGHT,
  },

  activeGenderText: {
    color: Colors.White,
  },

  problemInput: {
    width: '100%',
    height: vs(107),
    borderWidth: 1,
    borderColor: Colors.Primary_Light,
    borderRadius: ms(22),
    paddingHorizontal: ms(18),
    paddingVertical: vs(14),
    color: Colors.Primary,
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.REGULAR,
    marginBottom: vs(8),
  },

  bookBtn: {
    width: '100%',
    height: vs(30),

    backgroundColor: Colors.Primary,

    borderRadius: ms(28),

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: vs(30),
  },

  bookBtnText: {
    color: Colors.White,

    fontSize: FontSizes.Body,

    fontFamily: FONTS.SEMIBOLD,
  },
  bookedTimeChip: {
    backgroundColor: Colors.Primary_Light,
  },

  bookedTimeText: {
    color: Colors.Text_Primary,
  },
});
