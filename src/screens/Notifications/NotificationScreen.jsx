import { View, Text } from 'react-native';
import React from 'react';
import Notification from '../../components/common/Notification';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/common/Header';
export default function NotificationScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View>
        <Header title={'Notification Setting'} />{' '}
        <Notification title={'General Notification'} />
        <Notification title={'Sound'} />
        <Notification title={'Sound Call'} />
        <Notification title={'vibrate'} />
        <Notification title={'Special Offers'} />
        <Notification title={'Payments'} />
        <Notification title={'Promo and discount'} />
        <Notification title={'cashback'} />
      </View>
    </SafeAreaView>
  );
}
