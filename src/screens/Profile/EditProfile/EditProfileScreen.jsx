// React imports
import React, { useState } from 'react';

// React Native imports
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// Redux
import { useDispatch, useSelector } from 'react-redux';
import { updateProfileThunk } from '../../../redux/thunks/authThunk';
import { showSnackbar } from '../../../redux/slices/snackbarSlice';

// Components
import Header from '../../../components/common/Header';
import ProfileAvatar from '../../../components/common/ProfileAvatar';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';

// Styles
import Styles from './Styles';

// Constants
import { STRINGS } from '../../../constants/Strings';

export default function EditProfileScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const user = useSelector(state => state.auth.user);
  const { profileUpdate } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    mobile_number: user?.mobile_number || '',
    dob: user?.dob || '',
  });

  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    // Name Validation
    if (!formData.name.trim()) {
      dispatch(
        showSnackbar({
          message: 'Please enter your full name.',
          type: 'warning',
        }),
      );
      return;
    }

    if (formData.name.trim().length < 3) {
      dispatch(
        showSnackbar({
          message: 'Full name must be at least 3 characters.',
          type: 'warning',
        }),
      );
      return;
    }

    // Email Validation
    if (!formData.email.trim()) {
      dispatch(
        showSnackbar({
          message: 'Please enter your email.',
          type: 'warning',
        }),
      );
      return;
    }

    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(formData.email.trim())) {
      dispatch(
        showSnackbar({
          message: 'Please enter a valid email address.',
          type: 'warning',
        }),
      );
      return;
    }

    // Mobile Validation
    if (!formData.mobile_number.trim()) {
      dispatch(
        showSnackbar({
          message: 'Please enter your mobile number.',
          type: 'warning',
        }),
      );
      return;
    }

    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(formData.mobile_number.trim())) {
      dispatch(
        showSnackbar({
          message: 'Please enter a valid 10-digit mobile number.',
          type: 'warning',
        }),
      );
      return;
    }

    // DOB Validation
    if (!formData.dob.trim()) {
      dispatch(
        showSnackbar({
          message: 'Please enter your date of birth.',
          type: 'warning',
        }),
      );
      return;
    }

    const dobRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

    if (!dobRegex.test(formData.dob.trim())) {
      dispatch(
        showSnackbar({
          message: 'Date of birth must be in DD/MM/YYYY format.',
          type: 'warning',
        }),
      );
      return;
    }

    try {
      await dispatch(
        updateProfileThunk({
          userId: user.id,
          userData: {
            name: formData.name.trim(),
            email: formData.email.trim(),
            mobile_number: formData.mobile_number.trim(),
            dob: formData.dob.trim(),
          },
        }),
      ).unwrap();

      dispatch(
        showSnackbar({
          message: 'Profile updated successfully.',
          type: 'success',
        }),
      );

      navigation.goBack();
    } catch (error) {
      dispatch(
        showSnackbar({
          message:
            typeof error === 'string'
              ? error
              : error?.message || 'Something went wrong.',
          type: 'error',
        }),
      );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header title="Profile" varient="Profile" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <ProfileAvatar />

          <View style={Styles.formContainer}>
            <Text style={Styles.inputLabel}>Full Name</Text>

            <AppInput
              placeholder="Enter your full name"
              value={formData.name}
              onChangeText={text => handleChange('name', text)}
            />

            <Text style={Styles.inputLabel}>Email</Text>

            <AppInput
              placeholder={STRINGS.Email_Placeholder}
              keyboardType="email-address"
              value={formData.email}
              onChangeText={text => handleChange('email', text)}
            />

            <Text style={Styles.inputLabel}>Mobile Number</Text>

            <AppInput
              placeholder="Enter mobile number"
              keyboardType="phone-pad"
              value={formData.mobile_number}
              onChangeText={text => handleChange('mobile_number', text)}
            />

            <Text style={Styles.inputLabel}>Date of Birth</Text>

            <AppInput
              placeholder="DD/MM/YYYY"
              value={formData.dob}
              onChangeText={text => handleChange('dob', text)}
            />

            <View style={Styles.bottomContainer}>
              <CustomButton
                text={profileUpdate ? 'Updating...' : 'Update Profile'}
                onPress={handleSave}
                disabled={profileUpdate}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
