import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { StyleSheet } from 'react-native';
import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import Appointment from '../../assets/icons/Appointment.svg';
import Star from '../../assets/svg/Star.svg';
import Clock from '../../assets/icons/Clock.svg';
import Heart from '../../assets/svg/Heart.svg';
import Cross from '../../assets/icons/cross.svg';
import Mark from '../../assets/icons/mark.svg';
import CustomButton from '../common/CustomButton';
import { useNavigation } from '@react-navigation/native';
export default function AppointDocCard({ doctor, varient }) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* Top Section */}
      <View style={styles.topContainer}>
        <Image source={{ uri: doctor.avatar }} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.name}>{doctor.name}</Text>

          <Text style={styles.department}>{doctor.department}</Text>
          {varient === 0 && (
            <View style={styles.infoRow}>
              <View style={styles.ratingBadge}>
                <Star width={12} height={12} color="#2260FF" fill="#2260FF" />
                <Text style={styles.ratingText}>
                  {doctor.ratings.toFixed(1)}
                </Text>
              </View>

              <TouchableOpacity style={styles.favoriteBtn}>
                <Heart width={13} height={13} color="#2260FF" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {/* Bottom Section */}
      {varient === 0 && (
        <View style={styles.buttonContainer}>
          <CustomButton
            text="Re-Book"
            buttonStyle={styles.reBookButton}
            textStyle={styles.reBookText}
          />

          <CustomButton
            text="Add Review"
            buttonStyle={styles.reviewButton}
            textStyle={styles.reviewText}
            onPress={() =>
              navigation.navigate('Home', {
                screen: 'Review',
              })
            }
          />
        </View>
      )}

      {varient === 1 && (
        <View>
          <View style={styles.topContainer}>
            <View style={styles.textContainer}>
              <Appointment color={'#2260FF'} width={13} height={13} />
              <Text style={styles.detailsText}>Sunday, 12 June</Text>
            </View>

            <View style={styles.textContainer}>
              <Clock color={'#2260FF'} width={13} height={13} />
              <Text style={styles.detailsText}>9:30 AM - 10:00 AM</Text>
            </View>
          </View>
          <View style={styles.bottomRow}>
            <CustomButton
              text={'Details'}
              buttonStyle={styles.detailsBtton}
              textStyle={styles.reviewText}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'CancelAppointment',
                })
              }
            />
            <TouchableOpacity style={styles.favoriteBtn}>
              <Mark width={13} height={13} color="#2260FF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.favoriteBtn}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'CancelAppointment',
                })
              }
            >
              <Cross width={13} height={13} color="#2260FF" />
            </TouchableOpacity>
          </View>
        </View>
      )}
      {varient === 2 && (
        <CustomButton
          text="Add Review"
          buttonStyle={styles.reviewBtn}
          textStyle={styles.rvText}
          onPress={() =>
            navigation.navigate('Home', {
              screen: 'Review',
            })
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignSelf: 'center',
    backgroundColor: '#CAD6FF',
    borderRadius: ms(24),
    padding: ms(12),
    marginVertical: vs(8),
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: ms(4),
  },

  image: {
    width: s(78),
    height: s(78),
    borderRadius: s(39),
  },

  content: {
    flex: 1,
    marginLeft: ms(15),
  },

  name: {
    color: '#2260FF',
    fontSize: ms(18),
    fontFamily: FONTS.SEMIBOLD,
  },

  department: {
    color: '#555',
    fontSize: ms(14),
    fontFamily: FONTS.REGULAR,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vs(4),
  },

  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',

    borderRadius: ms(18),

    paddingHorizontal: ms(10),
    paddingVertical: vs(4),
  },

  ratingText: {
    marginLeft: ms(4),

    color: '#2260FF',

    fontSize: ms(13),

    fontFamily: FONTS.MEDIUM,
  },

  favoriteBtn: {
    width: ms(28),
    height: ms(28),

    marginLeft: ms(10),

    borderRadius: ms(14),

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: ms(4),
    paddingRight: ms(14),
  },
  detailsBtton: {
    flex: 1,
    height: vs(24),
    backgroundColor: '#2260FF',
    borderRadius: ms(22),
    width: s(180),
    marginLeft: ms(10),
  },
  detailsText: {
    fontFamily: FONTS.EXTRALIGHT,
    color: '#2260FF',
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(8),
    paddingVertical: ms(1),
    gap: ms(5),
    backgroundColor: '#FFFF',
    borderRadius: ms(16),
    marginLeft: ms(12),
  },
  reBookButton: {
    flex: 1,

    height: vs(27),
    width: s(120),
    backgroundColor: '#fff',
    borderRadius: ms(22),
  },

  reBookText: {
    color: '#2260FF',
    fontSize: ms(20),
    fontFamily: FONTS.REGULAR,
  },

  reviewButton: {
    flex: 1,
    height: vs(27),
    backgroundColor: '#2260FF',
    borderRadius: ms(22),
    width: s(120),
  },
  reviewText: {
    color: '#FFFFFF',
    fontSize: ms(20),
    fontFamily: FONTS.REGULAR,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  reviewBtn: {
    flex: 1,
    height: vs(27),
    backgroundColor: '#2260FF',
    borderRadius: ms(22),
    width: '90%',
    alignSelf: 'center',
  },
  rvText: {
    color: '#FFFFFF',
    fontSize: ms(20),
    fontFamily: FONTS.REGULAR,
  },
});
