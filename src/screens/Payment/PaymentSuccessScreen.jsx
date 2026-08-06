import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../components/common/Header';
import Success from '../../assets/icons/Success';
import Appointment from '../../assets/icons/Appointment.svg';
import Clock from '../../assets/icons/Clock.svg';
import { FONTS } from '../../constants/Fonts';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontSizes } from '../../constants/GloablStyle';
export default function PaymentSuccessScreen() {
  const navgation = useNavigation();
  setTimeout(() => {
    navgation.navigate('Main');
  }, 1000);
  return (
    <SafeAreaView style={styles.container}>
      <Header title={null} vectorColor={Colors.White} />

      <View style={styles.topContainer}>
        <Success width={180} height={180} />

        <Text style={styles.title}>Congratulation</Text>

        <Text style={styles.subTitle}>Payment is Successfull</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.infoText}>
          You have successfully booked an appointment with
        </Text>

        <Text style={styles.doctorName}>Dr. Olivia Turner, M.D.</Text>

        <View style={styles.bottomRow}>
          <View style={styles.row}>
            <Appointment width={20} height={20} color={Colors.White} />

            <Text style={styles.rowText}>July 31, 2026</Text>
          </View>

          <View style={styles.row}>
            <Clock width={20} height={20} color={Colors.White} />

            <Text style={styles.rowText}>10:00 AM</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Primary,
    paddingHorizontal: 28,
  },

  topContainer: {
    alignItems: 'center',
    marginTop: 40,
  },

  title: {
    fontSize: 40,
    color: Colors.White,
    fontFamily: FONTS.SEMIBOLD,
    marginTop: 24,
  },

  subTitle: {
    fontSize: 24,
    color: Colors.White,
    fontFamily: FONTS.MEDIUM,
    marginTop: 10,
  },

  card: {
    width: '85%',
    alignSelf: 'center',
    marginTop: 70,
    borderWidth: 1,
    borderColor: Colors.White,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 22,
  },

  infoText: {
    textAlign: 'center',
    color: Colors.White,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.LIGHT,
    // lineHeight: 28,
  },

  doctorName: {
    fontFamily: FONTS.EXTRABOLD,
    textAlign: 'center',
    color: Colors.White,
    fontSize: FontSizes.Body,
    marginTop: 20,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowText: {
    color: Colors.White,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.MEDIUM,
    marginLeft: 8,
  },
});
