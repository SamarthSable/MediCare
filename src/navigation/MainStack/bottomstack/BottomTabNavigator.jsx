import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import MyProfielScreen from '../../../screens/Profile/MyProfile/MyProfileScreen';
import AppointMentScreen from '../../../screens/Appointment/AppointMentScreen';

import Home from '../../../assets/icons/Home.svg';
import Chat from '../../../assets/icons/Chat.svg';
import Profile from '../../../assets/icons/Profile.svg';
import Appointment from '../../../assets/icons/Appointment.svg';
import DoctorStack from './commonstack/DoctorStack';
import ChatScreen from '../../../screens/Chat/ChatScreen';
import { Colors } from '../../../constants/GloablStyle';
const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          height: 52,
          marginHorizontal: 40,
          paddingTop: 5,
          borderRadius: 35,
          backgroundColor: Colors.Primary,
        },
        tabBarActiveTintColor: Colors.activeTab,
        tabBarInactiveTintColor: Colors.White,
      }}
    >
      <Tab.Screen
        name="Home"
        component={DoctorStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <Home color={focused ? Colors.activeTab : Colors.White} />
          ),
        }}
      />

      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Chat color={focused ? Colors.activeTab : Colors.White} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={MyProfielScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Profile color={focused ? Colors.activeTab : Colors.White} />
          ),
        }}
      />
      <Tab.Screen
        name="Appointment"
        component={AppointMentScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Appointment color={focused ? Colors.activeTab : Colors.White} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
