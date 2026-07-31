import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import styles from './Styles';

const dates = [
  { id: '1', day: '9', week: 'MON', active: false },
  { id: '2', day: '10', week: 'TUE', active: false },
  { id: '3', day: '11', week: 'WED', active: true },
  { id: '4', day: '12', week: 'THU', active: false },
  { id: '5', day: '13', week: 'FRI', active: true },
  { id: '6', day: '14', week: 'SAT', active: true },
];

const DateItem = ({ item }) => (
  <TouchableOpacity
    style={[styles.dateBox, item.active && styles.activeDateBox]}
  >
    <Text style={[styles.day, item.active && styles.activeText]}>
      {item.day}
    </Text>

    <Text style={[styles.week, item.active && styles.activeText]}>
      {item.week}
    </Text>
  </TouchableOpacity>
);

export default function ScheduleCard() {
  return (
    <View style={styles.wrapper}>
      {/* Date List */}

      <FlatList
        horizontal
        data={dates}
        style={{ flexGrow: 0 }}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <DateItem item={item} />}
        showsHorizontalScrollIndicator={false}
      />

      {/* Schedule */}

      <View style={styles.container}>
        <Text style={styles.header}>11 Wednesday - Today</Text>

        <View style={styles.timeline}>
          {/* Left Time */}

          <View style={styles.timeColumn}>
            <Text style={styles.time}>9 AM</Text>

            <Text style={styles.time}>10 AM</Text>

            <Text style={styles.time}>11 AM</Text>

            <Text style={styles.time}>12 AM</Text>
          </View>

          {/* Right */}

          <View style={styles.scheduleArea}>
            <View style={styles.line} />

            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.name}>Dr. Olivia Turner, M.D.</Text>

                <View style={styles.iconRow}>
                  <Text style={styles.icon}>✔</Text>
                  <Text style={styles.icon}>✕</Text>
                </View>
              </View>

              <Text style={styles.desc}>Treatment and prevention of</Text>

              <Text style={styles.desc}>skin and photodermatitis.</Text>
            </View>

            <View style={styles.bottomLine} />
          </View>
        </View>
      </View>
    </View>
  );
}
