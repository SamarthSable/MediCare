import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import { logoutThunk } from '../../../redux/thunks/authThunk';

import ProfileMenuItem from '../../../components/common/ProfileMenuItem';
import Header from '../../../components/common/Header';
import ProfileAvatar from '../../../components/common/ProfileAvatar';
import LogoutModal from './LogoutModal';

import Prof from '../../../assets/icons/Prof.svg';
import Settings from '../../../assets/icons/Settings.svg';
import Logout from '../../../assets/icons/Logout.svg';
import Payment from '../../../assets/icons/Payment.svg';
import PrivacyPolicy from '../../../assets/icons/PrivacyPolicy.svg';
import Help from '../../../assets/icons/Help.svg';
import Fav from '../../../assets/icons/Fav.svg';
import { Colors } from '../../../constants/GloablStyle';

export default function MyProfileScreen() {
  const dispatch = useDispatch();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = async () => {
    setShowLogoutModal(false);
    await dispatch(logoutThunk());
  };
  const profileMenuItems = [
    {
      id: '1',
      Icon: Prof,
      title: 'Profile',
      newPage: 'EditProfile',
    },
    {
      id: '2',
      Icon: Fav,
      title: 'Favorite',
      newPage: {
        name: 'Home',
        params: {
          screen: 'Doctors',
        },
      },
    },
    {
      id: '3',
      Icon: Payment,
      title: 'Payment Method',
      newPage: 'PaymentMethod',
    },
    {
      id: '4',
      Icon: PrivacyPolicy,
      title: 'Privacy Policy',
      newPage: 'PrivacyPolicy',
    },
    {
      id: '5',
      Icon: Settings,
      title: 'Settings',
      newPage: 'Settings',
    },
    {
      id: '6',
      Icon: Help,
      title: 'Help',
      newPage: 'HelpCenter',
    },
    {
      id: '7',
      Icon: Logout,
      title: 'Logout',
      onPress: () => setShowLogoutModal(true),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title="My Profile" />

        <ProfileAvatar />

        <View
          style={{
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {profileMenuItems.map(item => (
            <ProfileMenuItem
              key={item.id}
              Icon={item.Icon}
              title={item.title}
              newPage={item.newPage}
              onPress={item.onPress}
            />
          ))}
        </View>
      </View>

      <LogoutModal
        visible={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onLogout={handleLogout}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
    alignItems: 'center',
  },
});
