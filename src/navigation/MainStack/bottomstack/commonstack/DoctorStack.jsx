import { View, Text } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../../../../screens/Home/HomeScreen';
import DoctorsScreen from '../../../../screens/Doctors/DoctorsScreen';
import Notification from '../../../../screens/Notifications/NofiticationScreen';
import CancelAppointmentScreen from '../../../../screens/Appointment/CancelAppointmentScreen';
import ScheduleScreen from '../../../../screens/Appointment/ScheduleScreen';
import AppointmentDetailScreen from '../../../../screens/Appointment/AppointmentDetailScreen';
import ReviewScreen from '../../../../screens/Appointment/ReviewScreen';
const Stack = createNativeStackNavigator();
export default function DoctorStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={'Home'}
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'Doctors'}
        component={DoctorsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NotificationScreen"
        component={Notification}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Schedule"
        component={ScheduleScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AppointmentDetail"
        component={AppointmentDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CancelAppointment"
        component={CancelAppointmentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Review"
        component={ReviewScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
