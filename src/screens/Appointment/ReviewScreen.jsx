import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ms, s, vs } from 'react-native-size-matters';

import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import { FONTS } from '../../constants/Fonts';

const reasons = [
  'Rescheduling',
  'Weather Conditions',
  'Unexpected Work',
  'Others',
];
import { useNavigation } from '@react-navigation/native';
export default function ReviewScreen() {
  const [selectedReason, setSelectedReason] = useState('Weather Conditions');
  const [reason, setReason] = useState('');
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Review" />

      <Text style={styles.description}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShifs3O6cLl4caT3Xvpp2PGX7R1sopzxSv3TR6Z8E44w&s=10',
          }}
          style={styles.image}
        />
        <Text style={styles.name}>Dr. Olivia Turner, M.D.</Text>
        <Text style={styles.dept}>Dermato-Endocrinology</Text>
        <View></View>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Enter Your Comment Here..."
        placeholderTextColor="#2260FF"
        multiline
        textAlignVertical="top"
        value={reason}
        onChangeText={setReason}
      />

      <View style={styles.buttonContainer}>
        <CustomButton
          text="Add Review"
          onPress={() => {
            Alert.alert('Review Added Successfully');
            navigation.navigate('Home');
          }}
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
  imageContainer: {
    alignItems: 'center',
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 55,
  },

  description: {
    fontSize: ms(15),
    lineHeight: ms(22),
    color: '#2F2F2F',
    fontFamily: FONTS.REGULAR,
  },
  name: {
    fontFamily: FONTS.MEDIUM,
    color: '#2260FF',
    fontSize: ms(24),
  },
  dept: {
    fontFamily: FONTS.LIGHT,
    fontSize: ms(15),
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
