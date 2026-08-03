// React imports
import React, { useState } from 'react';

// React Native imports
import { View, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
// Components
import Header from '../../../components/common/Header';
import ProfileAvatar from '../../../components/common/ProfileAvatar';
import AppInput from '../../../components/common/AppInput';
import CustomButton from '../../../components/common/CustomButton';

// Styles
import Styles from './Styles';

// Constants
import { STRINGS } from '../../../constants/Strings';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfileThunk } from '../../../redux/thunks/authThunk';

export default function EditProfileScreen() {
  const user = useSelector(state => state.auth.user);
  const navigation = useNavigation();
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile_number: '',
    dob: '',
  });
  const dispatch = useDispatch();

  // Handle input changes
  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Save profile

  const handleSave = async () => {
    try {
      await dispatch(
        updateProfileThunk({
          userId: user.id,
          userData: formData,
        }),
      ).unwrap();

      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      console.log('Update Profile Error:', error);

      Alert.alert(
        'Error',
        typeof error === 'string'
          ? error
          : error?.message || 'Something went wrong',
      );
    }
  };

  return (
    <SafeAreaView style={Styles.container}>
      {/* Header */}
      <Header title="Profile" varient={'Profile'} />

      {/* Profile Image */}
      <ProfileAvatar />

      {/* Form */}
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

        {/* Save Button */}
        <View style={Styles.bottomContainer}>
          <CustomButton text="Update Profile" onPress={handleSave} />
        </View>
      </View>
    </SafeAreaView>
  );
}
