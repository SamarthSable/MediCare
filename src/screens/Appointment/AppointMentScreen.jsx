import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SegmentedControlTab from 'react-native-segmented-control-tab';
import { ms, vs } from 'react-native-size-matters';
import { useDispatch, useSelector } from 'react-redux';
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import Header from '../../components/common/Header';
import AppointDocCard from '../../components/appointment/AppointDocCard';

import { Colors, FontSizes } from '../../constants/GloablStyle';
import { FONTS } from '../../constants/Fonts';
import { getAppointmentsThunk } from '../../redux/thunks/appointmentThunk';

export default function AppointMentScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selectedDateFromHome = route.params?.selectedDate;
  const selectedIndexFromHome = route.params?.selectedIndex;
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { appointments } = useSelector(state => state.appointment);
  const { doctors } = useSelector(state => state.doctors);
  const { user } = useSelector(state => state.auth);
  const today = new Date().toISOString().split('T')[0];
  useEffect(() => {
    dispatch(getAppointmentsThunk());
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (selectedIndexFromHome !== undefined) {
        setSelectedIndex(selectedIndexFromHome);
      } else {
        setSelectedIndex(0);
      }

      return () => {
        navigation.setParams({
          selectedDate: undefined,
          selectedIndex: undefined,
        });
      };
    }, [selectedIndexFromHome]),
  );
  // useEffect(() => {
  //   if (selectedIndexFromHome !== undefined) {
  //     setSelectedIndex(selectedIndexFromHome);
  //   } else {
  //     setSelectedIndex(0);
  //   }
  //   // Clear params so they aren't reused
  //   // navigation.dispatch(
  //   //   CommonActions.setParams({
  //   //     selectedDate: undefined,
  //   //     selectedIndex: undefined,
  //   //   }),
  //   // );
  // }, [selectedIndexFromHome]);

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
  const filteredAppointments = useMemo(() => {
    let userAppointments = appointments
      .filter(item => item.userId === user.id)
      .sort((a, b) => {
        // Sort by date (ascending)
        if (a.selectedDate !== b.selectedDate) {
          return a.selectedDate.localeCompare(b.selectedDate);
        }

        // Same date -> sort by time (ascending)
        return (
          convertTimeToMinutes(a.selectedTime) -
          convertTimeToMinutes(b.selectedTime)
        );
      });

    switch (selectedIndex) {
      case 0:
        // Completed
        userAppointments = userAppointments.filter(item => {
          if (item.isCancelled) {
            return false;
          }

          // Past dates
          if (item.selectedDate < today) {
            return true;
          }

          // Today's completed appointments
          if (item.selectedDate === today) {
            return convertTimeToMinutes(item.selectedTime) < currentMinutes;
          }

          // Future dates
          return false;
        });
        break;

      case 1:
        // Upcoming
        userAppointments = userAppointments.filter(item => {
          if (item.isCancelled) {
            return false;
          }

          // Future dates
          if (item.selectedDate > today) {
            return true;
          }

          // Today's upcoming appointments
          if (item.selectedDate === today) {
            return convertTimeToMinutes(item.selectedTime) >= currentMinutes;
          }

          return false;
        });

        if (selectedDateFromHome) {
          userAppointments = userAppointments.filter(
            item => item.selectedDate === selectedDateFromHome,
          );
        }
        break;

      case 2:
        // Cancelled
        userAppointments = userAppointments.filter(item => item.isCancelled);
        break;

      default:
        break;
    }

    return userAppointments;
  }, [appointments, selectedIndex, user, selectedDateFromHome]);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="All Appointment" />

      <SegmentedControlTab
        values={['Complete', 'Upcoming', 'Cancelled']}
        selectedIndex={selectedIndex}
        onTabPress={setSelectedIndex}
        borderRadius={ms(30)}
        tabsContainerStyle={styles.tabsContainer}
        tabStyle={styles.tab}
        activeTabStyle={styles.activeTab}
        tabTextStyle={styles.tabText}
        activeTabTextStyle={styles.activeTabText}
      />

      <View style={styles.content}>
        <FlatList
          data={filteredAppointments}
          keyExtractor={item => item.id}
          renderItem={({ item }) => {
            const doctor = doctors.find(doc => doc.id === item.doctorId);

            return (
              <AppointDocCard
                appointment={item}
                doctor={doctor}
                varient={selectedIndex}
                navigation={navigation}
              />
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text>Book Your Appointments</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: ms(50),
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    backgroundColor: Colors.Background,
  },

  tabsContainer: {
    borderWidth: 0,
    backgroundColor: 'transparent',
  },

  tab: {
    backgroundColor: Colors.Primary_Light,
    borderWidth: 0,
    borderRadius: ms(30),
    marginHorizontal: ms(5),
    height: vs(27),
  },

  activeTab: {
    backgroundColor: Colors.Primary,
  },

  tabText: {
    color: Colors.Primary,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.MEDIUM,
  },

  activeTabText: {
    color: Colors.White,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.SEMIBOLD,
  },

  content: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 200,
  },
});
