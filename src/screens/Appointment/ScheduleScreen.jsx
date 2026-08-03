import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import dayjs from 'dayjs';
import { ms, s, vs } from 'react-native-size-matters';
import { useNavigation, useRoute } from '@react-navigation/native';

import AppointmentHeader from '../../components/appointment/ApointmentHeader';
import { FONTS } from '../../constants/Fonts';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../constants/GloablStyle';
export default function ScheduleScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [selectedDate, setSelectedDate] = useState(route.params.selectedDate);
  const doctor = route.params.doctor;
  const dates = [];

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
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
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

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  style={[styles.timeChip, active && styles.activeTimeChip]}
                  onPress={() => setSelectedTime(item)}
                >
                  <Text
                    style={[styles.timeText, active && styles.activeTimeText]}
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
            placeholderTextColor="#809CFF"
            style={styles.input}
          />

          {/* Age */}

          <Text style={styles.label}>Age</Text>

          <TextInput
            value={age}
            onChangeText={setAge}
            keyboardType="number-pad"
            placeholder="Age"
            placeholderTextColor="#809CFF"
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
            placeholderTextColor="#8EA8FF"
            textAlignVertical="top"
            style={styles.problemInput}
          />

          {/* Book Button */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.bookBtn}
            onPress={() =>
              navigation.navigate('AppointmentDetail', {
                day: dayjs(selectedDate).format('MMM D, YYYY'),
                doctor,
                patientType,
                fullName,
                age,
                gender,
                problem,
                selectedDate,
                selectedTime,
              })
            }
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
    backgroundColor: '#FFFFFF',
  },
  calendarContainer: {
    backgroundColor: '#CAD6FF',

    marginHorizontal: -ms(24),
    paddingHorizontal: ms(24),
    marginBottom: ms(14),
    paddingTop: vs(6),
    paddingBottom: vs(16),
  },

  monthText: {
    textAlign: 'left',
    color: Colors.PRIMARY,
    fontSize: ms(14),
    fontFamily: FONTS.MEDIUM,
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vs(8),
  },

  dateCard: {
    backgroundColor: '#FFFF',
    width: ms(46),
    height: ms(72),
    borderRadius: ms(22),
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeDateCard: {
    backgroundColor: Colors.PRIMARY,
  },

  dayName: {
    color: Colors.PRIMARY,
    fontSize: ms(13),
    fontFamily: FONTS.REGULAR,
  },

  dayNumber: {
    color: Colors.PRIMARY,
    fontSize: ms(20),
    fontFamily: FONTS.SEMIBOLD,
    marginTop: vs(4),
  },

  activeText: {
    color: '#FFFFFF',
  },

  content: {
    paddingHorizontal: ms(24),
    paddingBottom: vs(40),
  },

  sectionTitle: {
    marginBottom: vs(4),

    color: Colors.PRIMARY,

    fontSize: ms(14),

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

    backgroundColor: '#EEF3FF',

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: vs(4),
  },

  activeTimeChip: {
    backgroundColor: Colors.PRIMARY,
  },

  timeText: {
    color: '#7F9BFF',

    fontSize: ms(12),

    fontFamily: FONTS.LIGHT,
  },

  activeTimeText: {
    color: '#FFFFFF',
    fontFamily: FONTS.LIGHT,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.PRIMARY,
    marginVertical: vs(4),
  },

  patientTypeContainer: {
    flexDirection: 'row',
    marginBottom: vs(6),
  },

  patientTypeBtn: {
    borderWidth: 1,
    borderColor: Colors.PRIMARY,

    borderRadius: ms(20),

    paddingHorizontal: ms(18),

    marginRight: ms(10),

    backgroundColor: '#FFFFFF',
  },

  activePatientBtn: {
    backgroundColor: Colors.PRIMARY,
  },

  patientTypeText: {
    color: '#809CFF',
    fontSize: ms(14),
    fontFamily: FONTS.LIGHT,
    textAlign: 'center',
  },

  activePatientText: {
    color: '#FFFFFF',
  },

  label: {
    color: '#0000',
    fontSize: ms(12),
    fontFamily: FONTS.LIGHT,
    marginBottom: vs(4),
  },

  input: {
    width: '100%',
    height: vs(35),

    backgroundColor: '#EEF3FF',

    borderRadius: ms(16),

    paddingHorizontal: ms(16),

    color: Colors.PRIMARY,

    fontSize: ms(16),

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
    borderColor: Colors.PRIMARY,

    borderRadius: ms(18),

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',
  },

  activeGenderBtn: {
    backgroundColor: Colors.PRIMARY,
  },

  genderText: {
    color: '#809CFF',
    fontSize: ms(14),
    fontFamily: FONTS.LIGHT,
  },

  activeGenderText: {
    color: '#FFFFFF',
  },

  problemInput: {
    width: '100%',
    height: vs(107),
    borderWidth: 1,
    borderColor: '#CAD6FF',
    borderRadius: ms(22),
    paddingHorizontal: ms(18),
    paddingVertical: vs(14),
    color: Colors.PRIMARY,
    fontSize: ms(15),
    fontFamily: FONTS.REGULAR,
    marginBottom: vs(8),
  },

  bookBtn: {
    width: '100%',
    height: vs(30),

    backgroundColor: Colors.PRIMARY,

    borderRadius: ms(28),

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: vs(30),
  },

  bookBtnText: {
    color: '#FFFFFF',

    fontSize: ms(18),

    fontFamily: FONTS.SEMIBOLD,
  },
});
