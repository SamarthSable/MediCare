import { View, Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/common/Header';
import ProfileMenuItem from '../../components/common/ProfileMenuItem';
import Notification from '../../assets/icons/Notification.svg';
import Prof from '../../assets/icons/Prof.svg';
import PasswordManager from '../../assets/icons/PasswordManager.svg';
export default function SettingsScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ alignItems: 'center' }}>
        <Header title={'Settings'} />
        <ProfileMenuItem
          Icon={Notification}
          title={'Notification Settings'}
          newPage={'Notification'}
        />
        <ProfileMenuItem
          Icon={PasswordManager}
          title={'Password Manager'}
          newPage={'EditProfile'}
        />
        <ProfileMenuItem
          Icon={Prof}
          title={'Delete Account'}
          newPage={'EditProfile'}
        />
      </View>
    </SafeAreaView>
  );
}
