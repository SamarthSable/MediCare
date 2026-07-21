import { View } from 'react-native';
import React from 'react';
import ProfileMenuItem from '../../../components/common/ProfileMenuItem';
import Prof from '../../../assets/icons/Prof.svg';
import Settings from '../../../assets/icons/Settings.svg';
import Logout from '../../../assets/icons/Logout.svg';
import Payment from '../../../assets/icons/Payment.svg';
import PrivacyPolicy from '../../../assets/icons/PrivacyPolicy.svg';
import Help from '../../../assets/icons/Help.svg';
import Fav from '../../../assets/icons/Fav.svg';
import Header from '../../../components/common/Header';
import ProfileAvatar from '../../../components/common/ProfileAvatar';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function MyProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ alignItems: 'center' }}>
        <Header title={'My Profile'} />
        <ProfileAvatar />
        <View></View>
        <View
          style={{
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ProfileMenuItem
            Icon={Prof}
            title={'Profile'}
            newPage={'EditProfile'}
          />
          <ProfileMenuItem Icon={Fav} title={'Favorite'} />
          <ProfileMenuItem Icon={Payment} title={'Payment Method'} />
          <ProfileMenuItem Icon={PrivacyPolicy} title={'Privacy Policy'} />
          <ProfileMenuItem
            Icon={Settings}
            title={'Settings'}
            newPage={'Settings'}
          />
          <ProfileMenuItem Icon={Help} title={'Help'} />
          <ProfileMenuItem Icon={Logout} title={'Logout'} />
        </View>
      </View>
    </SafeAreaView>
  );
}
