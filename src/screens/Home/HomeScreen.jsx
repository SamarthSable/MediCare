import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { ms, s, vs } from 'react-native-size-matters';

import Styles from './Styles';
import DoctorCard from '../../components/doctor/DoctorCard';
import SocialButton from '../../components/common/SocialButton';
import AppInput from '../../components/common/AppInput';
import ScheduleCard from '../../components/appointment/ScheduleCard';

import Settings from '../../assets/icons/Settings.svg';
import Notification from '../../assets/svg/Notification.svg';
import Doc from '../../assets/icons/Doc.svg';
import Fav from '../../assets/icons/Fav.svg';
import Search from '../../assets/icons/Search.svg';
import Filter from '../../assets/icons/Filter.svg';

import { fetchDoctors } from '../../redux/thunks/doctorThunk';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();

  const { doctors, loading, error } = useSelector(state => state.doctors);
  const user = useSelector(state => state.auth.user);
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  useEffect(() => {
    if (doctors.length === 0) {
      dispatch(fetchDoctors());
    }
  }, [dispatch, doctors.length]);

  useEffect(() => {
    setFilteredDoctors(doctors);
  }, [doctors]);

  const filterData = text => {
    if (text.trim() === '') {
      setFilteredDoctors(doctors);
      return;
    }

    const filtered = doctors.filter(doctor =>
      doctor.name.toLowerCase().includes(text.toLowerCase()),
    );

    setFilteredDoctors(filtered);
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#2260FF" />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={Styles.container}>
      {/* Top Header */}
      <View style={Styles.topContiner}>
        <View style={Styles.topLeft}>
          <Image
            source={
              user?.avatar
                ? {
                    uri: user.avatar,
                  }
                : require('../../assets/images/Doctor1.png')
            }
            style={Styles.avatar}
          />

          <View>
            <Text style={Styles.text}>Hi, Welcome Back</Text>
            <Text>{user?.name || 'Guest'}</Text>
          </View>
        </View>

        <View style={Styles.topRight}>
          <SocialButton
            Icon={Notification}
            buttonStyle={Styles.btn}
            iconHeight={18}
            iconWidth={18}
            onPress={() => navigation.navigate('NotificationScreen')}
          />

          <SocialButton
            Icon={Settings}
            buttonStyle={Styles.btn}
            iconHeight={18}
            iconWidth={18}
            onPress={() => navigation.navigate('Settings')}
          />
        </View>
      </View>

      {/* Search */}
      <View style={Styles.topContiner}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Doctors')}
          style={Styles.iconContainer}
        >
          <Doc />
          <Text style={Styles.text}>Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Doctors')}
          style={Styles.iconContainer}
        >
          <Fav height={vs(16)} width={s(16)} />
          <Text style={Styles.text}>Favirote</Text>
        </TouchableOpacity>
        <View style={Styles.search}>
          <AppInput
            onChangeText={filterData}
            leftIcon={<Filter />}
            rightIcon={<Search />}
            inputStyle={Styles.input}
          />
        </View>
      </View>

      {/* Doctors List */}
      <FlatList
        data={filteredDoctors}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <DoctorCard doctor={item} varient="Home" />}
        style={{
          width: '100%',
          flex: 1,
        }}
        contentContainerStyle={{
          paddingBottom: ms(50),
        }}
        ListHeaderComponent={<ScheduleCard />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
