// React imports
import React, { useState } from 'react';

// React Native imports
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    dob: '',
  });

  // Handle input changes
  const handleChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // Save profile
  const handleSave = () => {
    console.log('Updated Profile:', formData);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {/* Header */}
        <Header title="Edit Profile" />

        {/* Profile Image */}
        <ProfileAvatar />

        {/* Form */}
        <View style={Styles.formContainer}>
          <Text style={Styles.inputLabel}>Full Name</Text>

          <AppInput
            placeholder="Enter your full name"
            value={formData.fullName}
            onChangeText={text => handleChange('fullName', text)}
          />

          <Text style={Styles.inputLabel}>Email</Text>

          <AppInput
            placeholder={STRINGS.EMAIL_PLACEHOLDER}
            keyboardType="email-address"
            value={formData.email}
            onChangeText={text => handleChange('email', text)}
          />

          <Text style={Styles.inputLabel}>Mobile Number</Text>

          <AppInput
            placeholder="Enter mobile number"
            keyboardType="phone-pad"
            value={formData.mobile}
            onChangeText={text => handleChange('mobile', text)}
          />

          <Text style={Styles.inputLabel}>Date of Birth</Text>

          <AppInput
            placeholder="DD/MM/YYYY"
            value={formData.dob}
            onChangeText={text => handleChange('dob', text)}
          />

          {/* Save Button */}
          <View style={Styles.bottomContainer}>
            <CustomButton text="Save Changes" onPress={handleSave} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
