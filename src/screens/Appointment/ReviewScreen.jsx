import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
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
import { Colors, FontSizes } from '../../constants/GloablStyle';
import { showSnackbar } from '../../redux/slices/snackbarSlice';
import { useDispatch } from 'react-redux';
export default function ReviewScreen() {
  const [selectedReason, setSelectedReason] = useState('Weather Conditions');
  const [reason, setReason] = useState('');
  const navigation = useNavigation();
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Header title="Review" />
        <ScrollView>
          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
            placeholderTextColor={Colors.Primary}
            multiline
            textAlignVertical="top"
            value={reason}
            onChangeText={setReason}
          />

          <View style={styles.buttonContainer}>
            <CustomButton
              text="Add Review"
              onPress={() => {
                dispatch(
                  showSnackbar({
                    message: 'Review Added Successfully.',
                    type: 'success',
                  }),
                );

                navigation.navigate('Home');
              }}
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
  imageContainer: {
    alignItems: 'center',
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 55,
  },

  description: {
    fontSize: FontSizes.Small,
    lineHeight: ms(22),
    color: Colors.Text_Primary,
    fontFamily: FONTS.REGULAR,
  },
  name: {
    fontFamily: FONTS.MEDIUM,
    color: Colors.Primary,
    fontSize: FontSizes.Heading_Medium,
  },
  dept: {
    fontFamily: FONTS.LIGHT,
    fontSize: FontSizes.medium,
  },
  input: {
    marginTop: vs(18),
    minHeight: vs(166),
    backgroundColor: Colors.Input_Background,
    borderRadius: ms(18),
    padding: ms(16),
    fontSize: FontSizes.medium,
    color: Colors.Primary,
    fontFamily: FONTS.REGULAR,
  },

  buttonContainer: {
    paddingTop: ms(30),
    marginBottom: vs(20),
    alignSelf: 'center',
  },
});
