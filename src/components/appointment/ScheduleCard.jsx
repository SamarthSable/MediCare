import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import styles from './Styles';
import { Colors } from '../../constants/GloablStyle';

const DateItem = ({ item, selectedDate, onPress }) => (
  <TouchableOpacity
    onPress={() => onPress(item.selectedDate)}
    style={[
      styles.dateBox,
      selectedDate === item.selectedDate && styles.activeDateBox,
    ]}
  >
    <Text
      style={[
        styles.day,
        selectedDate === item.selectedDate && styles.activeText,
      ]}
    >
      {item.day}
    </Text>

    <Text
      style={[
        styles.week,
        selectedDate === item.selectedDate && styles.activeText,
      ]}
    >
      {item.week}
    </Text>

    {item.hasAppointment && (
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: 3,
          marginTop: 4,
          backgroundColor:
            selectedDate === item.selectedDate ? Colors.White : Colors.Primary,
        }}
      />
    )}
  </TouchableOpacity>
);

export default function ScheduleCard() {
  const navigation = useNavigation();

  const { appointments } = useSelector(state => state.appointment);
  const { doctors } = useSelector(state => state.doctors);
  const { user } = useSelector(state => state.auth);

  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date().toISOString().split('T')[0];
  const currentMinutes = new Date().getHours() * 60 + new Date().getMinutes();
  const convertTimeToMinutes = time => {
    const [clock, modifier] = time.split(' ');
    let [hours, minutes] = clock.split(':').map(Number);

    if (modifier === 'PM' && hours !== 12) {
      hours += 12;
    }

    if (modifier === 'AM' && hours === 12) {
      hours = 0;
    }

    return hours * 60 + minutes;
  };

  // Upcoming appointments only
  const userAppointments = useMemo(() => {
    return appointments
      .filter(item => {
        if (item.userId !== user?.id || item.isCancelled) {
          return false;
        }

        if (item.selectedDate > today) {
          return true;
        }

        if (item.selectedDate === today) {
          return convertTimeToMinutes(item.selectedTime) >= currentMinutes;
        }

        return false;
      })
      .sort((a, b) => {
        if (a.selectedDate !== b.selectedDate) {
          return a.selectedDate.localeCompare(b.selectedDate);
        }

        return (
          convertTimeToMinutes(a.selectedTime) -
          convertTimeToMinutes(b.selectedTime)
        );
      });
  }, [appointments, user]);
  //Same Day Appointmnes
  const sameDayAppointments = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    return appointments.filter(
      item =>
        item.userId === user?.id &&
        !item.isCancelled &&
        item.selectedDate === selectedDate,
    );
  }, [appointments, user, selectedDate]);

  // Calendar (next 30 days)
  const calendarDates = useMemo(() => {
    const dates = [];

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);

      const dateString = date.toISOString().split('T')[0];

      dates.push({
        id: dateString,
        selectedDate: dateString,
        day: date.getDate().toString(),
        week: date
          .toLocaleDateString('en-US', {
            weekday: 'short',
          })
          .toUpperCase(),
        hasAppointment: userAppointments.some(
          item => item.selectedDate === dateString,
        ),
      });
    }

    return dates;
  }, [userAppointments]);

  // Select first upcoming appointment automatically
  useEffect(() => {
    if (userAppointments.length > 0) {
      setSelectedDate(userAppointments[0].selectedDate);
    } else if (calendarDates.length > 0) {
      setSelectedDate(calendarDates[0].selectedDate);
    }
  }, [userAppointments, calendarDates]);

  // Latest appointment of selected date
  const latestAppointment = useMemo(() => {
    if (!selectedDate) {
      return null;
    }

    const dayAppointments = userAppointments
      .filter(item => {
        if (item.selectedDate !== selectedDate) {
          return false;
        }

        // If selected day is today, ignore past times
        if (selectedDate === today) {
          return convertTimeToMinutes(item.selectedTime) >= currentMinutes;
        }

        return true;
      })
      .sort((a, b) => {
        return (
          convertTimeToMinutes(a.selectedTime) -
          convertTimeToMinutes(b.selectedTime)
        );
      });

    return dayAppointments[0] || null;
  }, [selectedDate, userAppointments]);
  // Doctor details
  const doctor = useMemo(() => {
    if (!latestAppointment) {
      return null;
    }

    return doctors.find(item => item.id === latestAppointment.doctorId);
  }, [latestAppointment, doctors]);

  return (
    <View style={styles.wrapper}>
      {/* Calendar */}
      <FlatList
        horizontal
        data={calendarDates}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <DateItem
            item={item}
            selectedDate={selectedDate}
            onPress={setSelectedDate}
          />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 8,
        }}
      />

      {/* Appointment Card */}
      <View style={styles.container}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 15,
          }}
        >
          <Text style={styles.header}>Upcoming Appointment</Text>
          {latestAppointment && sameDayAppointments.length > 1 && (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Appointment', {
                  selectedIndex: 1,
                  selectedDate,
                })
              }
            >
              <Text
                style={{
                  color: Colors.Primary,
                  fontWeight: '600',
                }}
              >
                View All
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {latestAppointment && doctor ? (
          <View style={styles.timeline}>
            {/* Time */}
            <View style={styles.timeColumn}>
              <Text style={styles.time}>{latestAppointment.selectedTime}</Text>
            </View>

            {/* Card */}
            <View style={styles.scheduleArea}>
              <View style={styles.line} />

              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.name}>{doctor.name}</Text>

                  {/* <View style={styles.iconRow}>
                    <Text style={styles.icon}>✔</Text>
                    <Text style={styles.icon}>✕</Text>
                  </View> */}
                </View>

                <Text style={styles.desc}>{doctor.department}</Text>

                <Text style={styles.desc}>{latestAppointment.day}</Text>

                <Text style={styles.desc}>{latestAppointment.patientType}</Text>
              </View>

              <View style={styles.bottomLine} />
            </View>
          </View>
        ) : (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 40,
            }}
          >
            <Text style={styles.desc}>No Appointment Scheduled</Text>
          </View>
        )}
      </View>
    </View>
  );
}
