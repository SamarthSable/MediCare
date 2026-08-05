import { View, Alert, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/common/Header';
import ProfileMenuItem from '../../../components/common/ProfileMenuItem';
import Notification from '../../../assets/icons/Notification.svg';
import Prof from '../../../assets/icons/Prof.svg';
import DelAccountModal from './DelAccountModal';
import { deleteAccountThunk } from '../../../redux/thunks/authThunk';

import PasswordManager from '../../../assets/icons/PasswordManager.svg';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '../../../constants/GloablStyle';
export default function SettingsScreen() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const handleDelete = async () => {
    setShowLogoutModal(false);
    const result = await dispatch(deleteAccountThunk(user.id));
    if (deleteAccountThunk.fulfilled.match(result)) {
      Alert.alert('Success', 'Account deleted successfully.');
    } else {
      Alert.alert('Error', result.payload);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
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
          newPage={'PassManage'}
        />
        <ProfileMenuItem
          Icon={Prof}
          title={'Delete Account'}
          onPress={() => setShowLogoutModal(true)}
        />
      </View>

      <DelAccountModal
        visible={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onLogout={handleDelete}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
});
