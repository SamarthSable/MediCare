import { View, Text, Settings } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabNavigator from '../MainStack/bottomstack/BottomTabNavigator';

import EditProfileScreen from '../../screens/Profile/EditProfile/EditProfileScreen';
import SettingsScreen from '../../screens/Settings/SettingsScreen/SettingsScreen';
import NotificationScreen from '../../screens/Settings/NotificationSettings/NotificationScreen';
import PasswordManageScreen from '../../screens/Settings/PassManage/PasswordManageScreen';
import PrivacyPolicyScreen from '../../screens/Profile/PrivacyPolicy/PrivicyPolicyScreen';
import HelpCenterScreen from '../../screens/HelpCenter/HelpCenterScreen';

import PaymentMethodScreen from '../../screens/Payment/PaymentMethodScreen';
import PaymentSuccessScreen from '../../screens/Payment/PaymentSuccessScreen';
import MakePaymentScreen from '../../screens/Payment/MakePaymentScreen';
import AddCardScreen from '../../screens/Payment/AddCradScreen';
const Stack = createNativeStackNavigator();
export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={BottomTabNavigator} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="PassManage" component={PasswordManageScreen} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
      <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />

      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
      <Stack.Screen name="AddCard" component={AddCardScreen} />
      <Stack.Screen name="MakePayment" component={MakePaymentScreen} />
    </Stack.Navigator>
  );
}
