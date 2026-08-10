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
import { Colors, FontSizes } from '../../constants/GloablStyle';
export default function AppointDocCard({ doctor, appointment, varient }) {
  const navigation = useNavigation();

  if (!doctor) {
    return null;
  }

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
                <Star
                  width={12}
                  height={12}
                  color={Colors.Primary}
                  fill={Colors.Primary}
                />
                <Text style={styles.ratingText}>
                  {doctor.ratings.toFixed(1)}
                </Text>
              </View>

              <TouchableOpacity style={styles.favoriteBtn}>
                <Heart width={13} height={13} color={Colors.Primary} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {/* Completed */}
      {varient === 0 && (
        <View style={styles.buttonContainer}>
          <CustomButton
            text="Re-Book"
            buttonStyle={styles.reBookButton}
            textStyle={styles.reBookText}
            onPress={() =>
              navigation.navigate('Home', {
                screen: 'Doctors',
                params: {
                  doctor,
                },
              })
            }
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

      {/* Upcoming */}
      {varient === 1 && (
        <View>
          <View style={styles.topContainer}>
            <View style={styles.textContainer}>
              <Appointment color={Colors.Primary} width={13} height={13} />
              <Text style={styles.detailsText}>{appointment?.day}</Text>
            </View>

            <View style={styles.textContainer}>
              <Clock color={Colors.Primary} width={13} height={13} />
              <Text style={styles.detailsText}>
                {appointment?.selectedTime}
              </Text>
            </View>
          </View>

          <View style={styles.bottomRow}>
            <CustomButton
              text="Details"
              buttonStyle={styles.detailsBtton}
              textStyle={styles.reviewText}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'AppointmentDetail',
                  params: {
                    doctor,
                    appointment,
                    fromDetail: true,
                  },
                })
              }
            />

            <TouchableOpacity style={styles.favoriteBtn}>
              <Mark width={13} height={13} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.favoriteBtn}
              onPress={() =>
                navigation.navigate('Home', {
                  screen: 'CancelAppointment',
                  params: {
                    doctor,
                    appointment,
                  },
                })
              }
            >
              <Cross width={13} height={13} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Cancelled */}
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
    backgroundColor: Colors.Primary_Light,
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
    color: Colors.Primary,
    fontSize: ms(18),
    fontFamily: FONTS.SEMIBOLD,
  },

  department: {
    color: Colors.Text_Primary,
    fontSize: FontSizes.Small,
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

    backgroundColor: Colors.Background,

    borderRadius: ms(18),

    paddingHorizontal: ms(10),
    paddingVertical: vs(4),
  },

  ratingText: {
    marginLeft: ms(4),

    color: Colors.Primary,

    fontSize: ms(13),

    fontFamily: FONTS.MEDIUM,
  },

  favoriteBtn: {
    width: ms(28),
    height: ms(28),

    marginLeft: ms(10),

    borderRadius: ms(14),

    backgroundColor: Colors.White,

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
    backgroundColor: Colors.Primary,
    borderRadius: ms(22),
    width: s(180),
    marginLeft: ms(10),
  },
  detailsText: {
    fontFamily: FONTS.EXTRALIGHT,
    color: Colors.Primary,
  },
  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(8),
    paddingVertical: ms(1),
    gap: ms(5),
    backgroundColor: Colors.Background,
    borderRadius: ms(16),
    marginLeft: ms(12),
  },
  reBookButton: {
    flex: 1,

    height: vs(27),
    width: s(120),
    backgroundColor: Colors.White,
    borderRadius: ms(22),
  },

  reBookText: {
    color: Colors.Primary,
    fontSize: ms(20),
    fontFamily: FONTS.REGULAR,
  },

  reviewButton: {
    flex: 1,
    height: vs(27),
    backgroundColor: Colors.Primary,
    borderRadius: ms(22),
    width: s(120),
  },
  reviewText: {
    color: Colors.White,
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
    backgroundColor: Colors.Primary,
    borderRadius: ms(22),
    width: '90%',
    alignSelf: 'center',
  },
  rvText: {
    color: Colors.White,
    fontSize: ms(20),
    fontFamily: FONTS.REGULAR,
  },
});
