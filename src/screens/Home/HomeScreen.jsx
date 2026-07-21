import { View, Text } from 'react-native';
import React from 'react';
import DoctorCard from '../../components/doctor/DoctorCard';
export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
      }}
    >
      <DoctorCard />
      <DoctorCard />
      <DoctorCard />
      <DoctorCard />
    </View>
  );
}
