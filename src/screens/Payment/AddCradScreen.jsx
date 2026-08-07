import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import Chip from '../../assets/icons/Chip.svg';
import Polygon1 from '../../assets/icons/Polygon1';
import Polygon2 from '../../assets/icons/Polygon2';
import { Colors, FontSizes } from '../../constants/GloablStyle';
import { showSnackbar } from '../../redux/slices/snackbarSlice';
import { useDispatch } from 'react-redux';
export default function AddCardScreen() {
  const [holderName, setHolderName] = useState('Samarth Sable');
  const [cardNumber, setCardNumber] = useState('000 000 000 00');
  const [expiry, setExpiry] = useState('04/28');
  const [cvv, setCvv] = useState('0000');
  const navigation = useNavigation();
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Add Card" />

      <View style={styles.card}>
        {/* Polygon 1 */}
        <View style={styles.polygon1}>
          <Polygon1 width="80%" height="100%" />
        </View>

        {/* Polygon 2 */}
        <View style={styles.polygon2}>
          <Polygon2 />
        </View>

        {/* Card Content */}
        <View style={styles.content}>
          <View style={styles.logo} />

          <Text style={styles.cardNumber}>{cardNumber}</Text>

          <View style={styles.cardBottom}>
            <View>
              <Text style={styles.label}>Card Holder Name</Text>
              <Text style={styles.value}>{holderName}</Text>
            </View>

            <View>
              <Text style={styles.label}>Expiry Date</Text>
              <Text style={styles.value}>{expiry}</Text>
            </View>

            <Chip width={40} height={40} />
          </View>
        </View>
      </View>

      {/* Card Holder */}
      <Text style={styles.heading}>Card Holder Name</Text>

      <TextInput
        style={styles.input}
        value={holderName}
        onChangeText={setHolderName}
        placeholder="John Doe"
      />

      <Text style={styles.heading}>Card Number</Text>

      <TextInput
        style={styles.input}
        value={cardNumber}
        onChangeText={setCardNumber}
        keyboardType="number-pad"
        placeholder="000 000 000 00"
      />

      <View style={styles.row}>
        <View style={styles.half}>
          <Text style={styles.heading}>Expiry Date</Text>

          <TextInput
            style={styles.input}
            value={expiry}
            onChangeText={setExpiry}
            placeholder="04/28"
          />
        </View>

        <View style={styles.half}>
          <Text style={styles.heading}>CVV</Text>

          <TextInput
            style={styles.input}
            value={cvv}
            onChangeText={setCvv}
            keyboardType="number-pad"
            placeholder="0000"
          />
        </View>
      </View>

      <View style={{ flex: 1 / 2 }} />

      <CustomButton
        text="Save Card"
        buttonStyle={styles.button}
        onPress={() => {
          dispatch(
            showSnackbar({
              message: 'Card Added Successfully.',
              type: 'success',
            }),
          );
          navigation.navigate('PaymentMethod');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.Background,
    paddingHorizontal: 24,
  },
  button: { alignSelf: 'center' },
  card: {
    marginTop: 20,
    height: 210,
    borderRadius: 22,
    backgroundColor: Colors.Primary,
    overflow: 'hidden',
    position: 'relative',
  },

  polygon1: {
    position: 'absolute',
    top: -40,
    left: 0,
    width: '100%',
    height: '100%',
  },

  polygon2: {
    position: 'absolute',
    top: 0,
    right: 0,
  },

  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 22,
  },
  logo: {
    width: 58,
    height: 18,
    borderWidth: 2,
    borderColor: Colors.Background,
    borderRadius: 4,
    alignSelf: 'flex-end',
  },

  cardNumber: {
    color: Colors.White,
    fontSize: 28,
    letterSpacing: 2,
  },

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },

  label: {
    color: Colors.White,
    fontSize: FontSizes.Tiny,
  },

  value: {
    color: Colors.White,
    fontSize: 18,
    fontWeight: '700',
  },

  chip: {
    width: 38,
    height: 32,
  },

  heading: {
    marginTop: 22,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.Text_Primary,
  },

  input: {
    height: 56,
    borderRadius: 18,
    backgroundColor: Colors.Background,
    paddingHorizontal: 18,
    fontSize: 18,
    color: Colors.Primary,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  half: {
    width: '47%',
  },
});
