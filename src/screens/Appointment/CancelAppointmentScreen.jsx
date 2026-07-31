import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ms, s, vs } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import { FONTS } from '../../constants/Fonts';
import Colors from '../../constants/GloablStyle';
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
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Cancel Appointment" />

      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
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
                {isSelected && <View style={styles.radioInner} />}
              </View>

              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.infoText}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Your Reason Here..."
        placeholderTextColor="#2260FF"
        multiline
        textAlignVertical="top"
        value={reason}
        onChangeText={setReason}
      />

      <View style={styles.buttonContainer}>
        <CustomButton
          text="Cancel Appointment"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: ms(24),
  },

  description: {
    fontSize: ms(15),
    lineHeight: ms(22),
    color: '#2F2F2F',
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
    borderRadius: ms(22),
  },

  selectedContainer: {
    backgroundColor: '#CAD6FF',
  },

  radioOuter: {
    width: s(24),
    height: s(24),
    borderRadius: s(12),
    borderWidth: 2,
    borderColor: Colors.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioInner: {
    width: s(12),
    height: s(12),
    borderRadius: s(6),
    backgroundColor: Colors.PRIMARY,
  },

  optionText: {
    marginLeft: ms(12),
    fontSize: ms(16),
    color: '#0000',
    fontFamily: FONTS.LIGHT,
  },

  infoText: {
    color: '#809CFF',
    fontSize: ms(14),
    lineHeight: ms(16),
    fontFamily: FONTS.REGULAR,
    paddingTop: ms(8),
  },

  input: {
    marginTop: vs(18),
    minHeight: vs(166),
    backgroundColor: '#ECF1FF',
    borderRadius: ms(18),
    padding: ms(16),
    fontSize: ms(15),
    color: '#1F1F1F',
    fontFamily: FONTS.REGULAR,
  },

  buttonContainer: {
    paddingTop: ms(30),
    marginBottom: vs(20),
    alignSelf: 'center',
  },
});
