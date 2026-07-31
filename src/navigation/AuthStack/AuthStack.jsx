import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../../screens/Welcome/WelcomeScreen';
import LoginScreen from '../../screens/Auth/login/LoginScreen';
import SignupScreen from '../../screens/Auth/signup/SignupScreen';
import SetpassScreen from '../../screens/Auth/setpassword/SetPassScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />

      <Stack.Screen name="Login" component={LoginScreen} />

      <Stack.Screen name="SignUp" component={SignupScreen} />

      <Stack.Screen name="SetPass" component={SetpassScreen} />
    </Stack.Navigator>
  );
}
