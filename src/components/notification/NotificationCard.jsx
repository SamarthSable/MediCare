import { View, Text } from 'react-native';
import React from 'react';
import SocialButton from '../common/SocialButton';
import Appointment from '../../assets/icons/Appointment.svg';
import Styles from './Styles';
import { Colors } from '../../constants/GloablStyle';
export default function NotificationCard({ notification }) {
  const getTimeAgo = createdAt => {
    const now = new Date();
    const date = new Date(createdAt);

    const diff = now - date;

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes} M`;
    if (hours < 24) return `${hours} H`;
    return `${days} D`;
  };
  return (
    <View
      style={[
        Styles.container,
        !notification.isRead ? Styles.unreadContainer : Styles.readContainer,
      ]}
    >
      <SocialButton
        Icon={Appointment}
        iconColor={Colors.Primary_Light}
        buttonStyle={Styles.buttonStyle}
        iconWidth={'40%'}
      />

      <View style={Styles.contentContainer}>
        <Text style={Styles.title}>{notification.title}</Text>
        <Text style={Styles.description}>{notification.message}</Text>
      </View>

      <Text style={Styles.time}>{getTimeAgo(notification.createdAt)}</Text>
    </View>
  );
}
