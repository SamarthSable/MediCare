import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SegmentedControlTab from 'react-native-segmented-control-tab';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import Header from '../../components/common/Header';
import { useSelector } from 'react-redux';

import AppointDocCard from '../../components/appointment/AppointDocCard';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, FontSizes } from '../../constants/GloablStyle';
export default function AppointMentScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { doctors } = useSelector(state => state.doctors);

  useEffect(() => {
    if (route.params?.selectedIndex !== undefined) {
      setSelectedIndex(route.params.selectedIndex);
    }
  }, [route.params?.selectedIndex]);
  return (
    <SafeAreaView style={styles.container}>
      <Header title={'All Apointment'} />
      <SegmentedControlTab
        values={['Complete', 'Upcoming', 'Cancelled']}
        selectedIndex={selectedIndex}
        onTabPress={setSelectedIndex}
        borderRadius={ms(30)}
        tabsContainerStyle={styles.tabsContainer}
        tabStyle={styles.tab}
        activeTabStyle={styles.activeTab}
        tabTextStyle={styles.tabText}
        activeTabTextStyle={styles.activeTabText}
      />

      <View style={styles.content}>
        <FlatList
          data={doctors}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <AppointDocCard
              doctor={item}
              varient={selectedIndex}
              navigation={navigation}
            />
          )}
          style={{
            width: '100%',
            flex: 1,
          }}
          contentContainerStyle={{
            paddingBottom: ms(50),
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    backgroundColor: Colors.Background,
  },

  tabsContainer: {
    borderWidth: 0,
    backgroundColor: 'transparent',
  },

  tab: {
    backgroundColor: Colors.Primary_Light,
    borderWidth: 0,
    borderRadius: ms(30),
    marginHorizontal: ms(5),
    height: vs(27),
  },

  activeTab: {
    backgroundColor: Colors.Primary,
  },

  tabText: {
    color: Colors.Primary,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.MEDIUM,
  },

  activeTabText: {
    color: Colors.White,
    fontSize: FontSizes.medium,
    fontFamily: FONTS.SEMIBOLD,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
