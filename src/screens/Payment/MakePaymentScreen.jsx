import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';

import Star from '../../assets/svg/Star.svg';
import Chat from '../../assets/svg/Chat.svg';
import Professional from '../../assets/svg/Professional.svg';
import { FONTS } from '../../constants/Fonts';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../constants/GloablStyle';
export default function MakePaymentScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Blue Section */}
      <View style={styles.topContainer}>
        <Header title="Payment" color={{ color: '#FFF' }} vectorColor="#FFF" />

        <View style={styles.amountContainer}>
          <Text style={styles.amount}>$ 100.00</Text>
        </View>
      </View>

      {/* White Content */}
      <View style={styles.content}>
        {/* Doctor Info */}
        <View style={styles.doctorContainer}>
          <Image
            source={{
              uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShifs3O6cLl4caT3Xvpp2PGX7R1sopzxSv3TR6Z8E44w&s=10',
            }}
            style={styles.avatar}
          />

          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>Dr. Olivia Turner, M.D.</Text>

            <Text style={styles.speciality}>Dermato-Endocrinology</Text>

            <View style={styles.ratingRow}>
              <View style={styles.badge}>
                <Star width={14} height={14} color="#2260FF" fill="#2260FF" />
                <Text style={styles.badgeText}>5</Text>
              </View>

              <View style={styles.badge}>
                <Chat width={14} height={14} />
                <Text style={styles.badgeText}>60</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.favorite}>
            <Professional color={'#FFF'} height={14} width={14} />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Appointment Details */}
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.leftText}>Date / Hour</Text>
            <Text style={styles.rightText}>Month 24, Year / 10:00 AM</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.leftText}>Duration</Text>
            <Text style={styles.rightText}>30 Minutes</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.leftText}>Booking for</Text>
            <Text style={styles.rightText}>Another Person</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Payment Summary */}
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.leftText}>Amount</Text>
            <Text style={styles.rightText}>$100.00</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.leftText}>Duration</Text>
            <Text style={styles.rightText}>30 Minutes</Text>
          </View>

          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.leftText}>Total</Text>
            <Text style={styles.rightText}>$100</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Payment Method */}
        <View style={styles.row}>
          <Text style={styles.leftText}>Payment Method</Text>

          <View style={styles.paymentMethod}>
            <Text style={styles.rightText}>Card</Text>

            <TouchableOpacity onPress={() => navigation.navigate('AddCard')}>
              <Text style={styles.change}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomContainer}>
          <CustomButton
            text="Pay Now"
            onPress={() => navigation.navigate('PaymentSuccess')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  topContainer: {
    backgroundColor: Colors.Primary,
    paddingHorizontal: 24,
    paddingBottom: 35,
  },

  amountContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },

  amount: {
    fontSize: 40,
    color: '#FFF',
    fontFamily: FONTS.BOLD,
  },

  content: {
    flex: 1,
    backgroundColor: '#FFF',

    marginTop: -20,
    paddingHorizontal: 24,
    paddingTop: 30,
  },

  doctorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
  },

  doctorInfo: {
    flex: 1,
    marginLeft: 16,
  },

  doctorName: {
    fontSize: 16,
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },

  speciality: {
    fontSize: 12,
    color: '#0000',
    marginTop: 4,
    fontFamily: FONTS.LIGHT,
  },

  ratingRow: {
    flexDirection: 'row',
    marginTop: 12,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF1FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 12,
  },

  badgeText: {
    marginLeft: 6,
    color: Colors.Primary,
    fontFamily: FONTS.LIGHT,
    fontSize: 12,
  },

  favorite: {
    width: 28,
    height: 28,
    borderRadius: 21,
    backgroundColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  divider: {
    height: 1,
    backgroundColor: Colors.Primary,
    opacity: 0.4,
    marginVertical: 24,
  },

  section: {
    gap: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftText: {
    color: '#4378FF',
    fontSize: 13,
    fontFamily: FONTS.REGULAR,
  },

  rightText: {
    color: Colors.Text_Primary,
    fontSize: 13,
    fontFamily: FONTS.MEDIUM,
  },

  totalRow: {
    marginTop: 10,
  },

  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  change: {
    color: Colors.Primary,
    fontSize: 16,
    fontFamily: FONTS.MEDIUM,
    marginLeft: 16,
  },

  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
    alignSelf: 'center',
  },
});
