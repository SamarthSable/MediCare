import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/Home/HomeScreen';
import MyProfielScreen from '../screens/Profile/MyProfile/MyProfileScreen';

import Home from '../assets/icons/Home.svg';
import Chat from '../assets/icons/Chat.svg';
import Profile from '../assets/icons/Profile.svg';
import Appointment from '../assets/icons/Appointment.svg';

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
          borderRadius: 35,
          backgroundColor: '#2260FF',
        },
        tabBarActiveTintColor: '#00278C',
        tabBarInactiveTintColor: '#FFFFFF',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => <Home stroke={color} fill={color} />,
        }}
      />

      <Tab.Screen
        name="Chat"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => <Chat stroke={color} fill={color} />,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={MyProfielScreen}
        options={{
          tabBarIcon: ({ color }) => <Profile stroke={color} fill={color} />,
        }}
      />

      <Tab.Screen
        name="Appointment"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Appointment stroke={color} fill={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
