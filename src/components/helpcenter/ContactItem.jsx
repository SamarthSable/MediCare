import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../../screens/HelpCenter/Styles';

import SocialButton from '../../components/common/SocialButton';
import DownVector from '../../assets/icons/DownVector.svg';
export default function ContactItem({ title, icon }) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.contactCard}>
      <View style={styles.contactLeft}>
        <SocialButton Icon={icon} />

        <Text style={styles.contactTitle}>{title}</Text>
      </View>

      <DownVector />
    </TouchableOpacity>
  );
}
