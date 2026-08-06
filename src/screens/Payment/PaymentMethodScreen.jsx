import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Header from '../../components/common/Header';
import PaymentOptionCard from '../../components/payment/PaymentOptionCard';

import CardIcon from '../../assets/icons/CardIcon.svg';
import AppleIcon from '../../assets/icons/AppleIcon.svg';
import PaypalIcon from '../../assets/icons/PaypalIcon.svg';
import GoogleIcon from '../../assets/icons/GoogleIcon.svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FONTS } from '../../constants/Fonts';
import { Colors } from '../../constants/GloablStyle';

export default function PaymentMethodScreen() {
  const [selected, setSelected] = useState('google');

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Payment Method" />

      <Text style={styles.heading}>Credit & Debit Card</Text>

      <PaymentOptionCard
        title="Add New Card"
        Icon={CardIcon}
        value="card"
        selected={selected}
        onPress={setSelected}
        newPage={'AddCard'}
      />

      <Text style={[styles.heading, { marginTop: 35 }]}>
        More Payment Option
      </Text>

      <PaymentOptionCard
        title="Apple Pay"
        Icon={AppleIcon}
        value="apple"
        selected={selected}
        onPress={setSelected}
        newPage={'MakePayment'}
      />

      <PaymentOptionCard
        title="Paypal"
        Icon={PaypalIcon}
        value="paypal"
        selected={selected}
        onPress={setSelected}
        newPage={'MakePayment'}
      />

      <PaymentOptionCard
        title="Google Play"
        Icon={GoogleIcon}
        value="google"
        selected={selected}
        onPress={setSelected}
        newPage={'MakePayment'}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: Colors.Background,
  },

  heading: {
    fontFamily: FONTS.REGULAR,
    fontSize: 20,
    color: Colors.Text_Primary,
    marginBottom: 18,
    marginTop: 25,
  },
});
