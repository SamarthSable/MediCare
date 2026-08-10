import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { useNavigation } from '@react-navigation/native';
import { Colors, FontSizes } from '../../constants/GloablStyle';
export default function CalanderCard({ doctor }) {
  const today = new Date().toISOString().split('T')[0];
  const navigation = useNavigation();
  const [selectedDate, setSelectedDate] = useState(today);

  return (
    <View style={styles.container}>
      {/* Month Header */}

      <View style={styles.monthHeader}>
        <TouchableOpacity>
          <Text style={styles.arrow}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.monthText}>August</Text>

        <TouchableOpacity>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Week Days */}

      <View style={styles.weekContainer}>
        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
          <View key={day} style={styles.dayChip}>
            <Text style={styles.dayChipText}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Calendar */}

      <View style={styles.calendarCard}>
        <Calendar
          current={selectedDate}
          minDate={today}
          hideArrows
          renderHeader={() => null}
          hideDayNames
          hideExtraDays
          firstDay={1}
          enableSwipeMonths
          dayComponent={({ date, state }) => {
            const isDisabled = state === 'disabled';
            const isSelected = date.dateString === selectedDate;

            // Past/disabled dates are rendered as a normal View.
            // This removes the TouchableOpacity press/opacity effect.
            if (isDisabled) {
              return (
                <View style={styles.day}>
                  <Text style={styles.disabledDayText}>{date.day}</Text>
                </View>
              );
            }

            // Today and future dates remain pressable.
            return (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  setSelectedDate(date.dateString);

                  navigation.navigate('Schedule', {
                    selectedDate: date.dateString,
                    doctor,
                  });
                }}
                style={[styles.day, isSelected && styles.selectedDay]}
              >
                <Text
                  style={[styles.dayText, isSelected && styles.selectedDayText]}
                >
                  {date.day}
                </Text>
              </TouchableOpacity>
            );
          }}
          markedDates={{
            [selectedDate]: {
              selected: true,
              selectedColor: Colors.Primary,
            },
          }}
          theme={{
            calendarBackground: Colors.White,
            todayTextColor: Colors.Primary,
            selectedDayBackgroundColor: Colors.Primary,
            selectedDayTextColor: Colors.White,
            textDayFontSize: FontSizes.Small,
            textDayFontFamily: FONTS.MEDIUM,
            textDisabledColor: Colors.disable,

            'stylesheet.calendar.main': {
              week: {
                marginTop: 0,
                marginBottom: 0,
                flexDirection: 'row',
                justifyContent: 'space-around',
              },
            },
          }}
          style={styles.calendar}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Primary_Light,
    borderRadius: ms(28),
    padding: ms(15),
    marginTop: 10,
    marginBottom: ms(30),
  },

  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(18),
  },

  arrow: {
    color: Colors.Primary,
    fontSize: FontSizes.Heading_Medium,
    fontFamily: FONTS.BOLD,
  },

  monthText: {
    color: Colors.Primary,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.MEDIUM,
    fontWeight: 500,
  },

  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vs(15),
  },

  dayChip: {
    width: ms(34),
    height: ms(34),
    borderRadius: ms(17),
    backgroundColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dayChipText: {
    color: Colors.White,
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.LIGHT,
  },

  calendarCard: {
    backgroundColor: Colors.White,
    borderRadius: ms(25),
    overflow: 'hidden',
    paddingVertical: vs(8),
  },

  calendar: {
    borderRadius: ms(25),
  },
  day: {
    width: ms(32),
    height: ms(32),
    borderRadius: ms(16),
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedDay: {
    backgroundColor: Colors.Primary,
  },

  dayText: {
    color: Colors.Text_Primary,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.MEDIUM,
  },

  selectedDayText: {
    color: Colors.White,
  },

  disabledDayText: {
    color: Colors.disable,
    fontSize: FontSizes.Small,
    fontFamily: FONTS.MEDIUM,
  },
});
