import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ms, vs } from 'react-native-size-matters';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes, Radius } from '../../constants/GloablStyle';
import { useDispatch } from 'react-redux';
import { cancelAppointmentThunk } from '../../redux/thunks/appointmentThunk';
import { showSnackbar } from '../../redux/slices/snackbarSlice';
const reasons = [
  'Rescheduling',
  'Weather Conditions',
  'Unexpected Work',
  'Others',
];

export default function CancelAppointmentScreen() {
  const [selectedReason, setSelectedReason] = useState('Weather Conditions');
  const [reason, setReason] = useState('');

  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();

  const { appointment } = route.params;

  const handleCancelAppointment = async () => {
    try {
      await dispatch(
        cancelAppointmentThunk({
          appointmentId: appointment.id,
          appointment: {
            ...appointment,
            isCancelled: true,
            cancelReason: selectedReason,
            customReason: reason,
          },
        }),
      ).unwrap();

      dispatch(
        showSnackbar({
          message: 'Appointment cancelled successfully.',
          type: 'success',
        }),
      );

      navigation.navigate('Appointment', {
        selectedIndex: 2,
      });
    } catch (error) {
      dispatch(
        showSnackbar({
          message:
            typeof error === 'string'
              ? error
              : error?.message || 'Failed to cancel appointment.',
          type: 'error',
        }),
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Header title="Cancel Appointment" />

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>

          <View style={styles.optionsContainer}>
            {reasons.map(item => {
              const isSelected = selectedReason === item;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  style={[
                    styles.optionContainer,
                    isSelected && styles.selectedContainer,
                  ]}
                  onPress={() => setSelectedReason(item)}
                >
                  <View style={styles.radioOuter}>
                    <View
                      style={[
                        styles.radioInner,
                        isSelected && styles.radioInnerActive,
                      ]}
                    />
                  </View>

                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.infoText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Your Reason Here..."
            placeholderTextColor={Colors.Primary}
            multiline
            textAlignVertical="top"
            value={reason}
            onChangeText={setReason}
          />

          <View style={styles.buttonContainer}>
            <CustomButton
              text="Cancel Appointment"
              onPress={handleCancelAppointment}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
    paddingHorizontal: ms(24),
  },

  description: {
    fontSize: FontSizes.Small,
    lineHeight: ms(22),
    color: Colors.Text_Primary,
    fontFamily: FONTS.REGULAR,
  },

  optionsContainer: {
    paddingTop: ms(16),
  },

  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vs(7),
    paddingHorizontal: ms(8),
    borderRadius: Radius.xl,
  },

  selectedContainer: {
    backgroundColor: Colors.Primary_Light,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.Primary,
  },
  radioInnerActive: {
    backgroundColor: Colors.Primary,
  },

  optionText: {
    marginLeft: ms(12),
    fontSize: FontSizes.medium,
    color: Colors.Text_Primary,
    fontFamily: FONTS.LIGHT,
  },

  infoText: {
    color: Colors.Text_Secondary,
    fontSize: FontSizes.Small,
    lineHeight: ms(16),
    fontFamily: FONTS.REGULAR,
    paddingTop: ms(8),
  },

  input: {
    marginTop: vs(18),
    minHeight: vs(166),
    backgroundColor: Colors.Input_Background,
    borderRadius: ms(18),
    padding: ms(16),
    fontSize: FontSizes.Small,
    color: Colors.Text_Secondary,
    fontFamily: FONTS.LIGHT,
  },

  buttonContainer: {
    paddingTop: ms(30),
    marginBottom: vs(20),
    alignSelf: 'center',
  },
});
