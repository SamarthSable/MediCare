import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import Header from '../../components/common/Header';
import Heart from '../../assets/svg/Heart.svg';
import Star from '../../assets/svg/Star.svg';
import Male from '../../assets/svg/Male.svg';
import Female from '../../assets/svg/Female.svg';
import AppointmentHeader from '../../components/appointment/ApointmentHeader';
import Styles from './Styles';

import SocialButton from '../../components/common/SocialButton';
import DoctorCard from '../../components/doctor/DoctorCard';
import DoctorInfo from '../../components/doctor/DoctorInfo';
import FavServiceItem from '../../components/doctor/FavServiceItem';
import { ms, s, vs } from 'react-native-size-matters';
import { fetchDoctors } from '../../redux/thunks/doctorThunk';
import { stopScheduling } from '../../redux/slices/appointmentSlice';

export default function DoctorsScreen() {
  const dispatch = useDispatch();

  const { doctors, loading, error } = useSelector(state => state.doctors);
  const { isScheduling } = useSelector(state => state.appointment);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [filter, setFilter] = useState('Doctor');
  const [activeTab, setActiveTab] = useState('doctors');
  const [doctorInfo, setDoctorInfo] = useState(null);
  const servicesData = [
    ...new Map(
      filteredDoctors.map(item => [
        item.department,
        {
          id: item.department,
          department: item.department,
          description: item.focus,
        },
      ]),
    ).values(),
  ];

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(stopScheduling());
      };
    }, [dispatch]),
  );
  useEffect(() => {
    dispatch(fetchDoctors());
  }, [dispatch]);

  useEffect(() => {
    setFilteredDoctors(doctors);
  }, [doctors]);

  function handelFilter(name) {
    setFilter(name);

    if (name === 'Doctor') {
      setFilteredDoctors(
        [...doctors].sort((a, b) => a.name.localeCompare(b.name)),
      );
    } else if (name === 'Rating') {
      setFilteredDoctors([...doctors].sort((a, b) => b.ratings - a.ratings));
    } else if (name === 'Male') {
      setFilteredDoctors(doctors.filter(d => d.gender === 'male'));
    } else if (name === 'Female') {
      setFilteredDoctors(doctors.filter(d => d.gender === 'female'));
    } else if (name === 'Favorite') {
      // Add favorite filter later
      setFilteredDoctors(doctors);
    }
    setDoctorInfo(null);
    setActiveTab('doctors');
  }

  if (loading) {
    return (
      <SafeAreaView style={Styles.mainContainer}>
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
      <SafeAreaView style={Styles.mainContainer}>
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
    <SafeAreaView style={Styles.mainContainer}>
      <View style={Styles.container}>
        {isScheduling ? (
          <AppointmentHeader title={'Working'} />
        ) : (
          <Header
            title={!doctorInfo ? filter : 'Doctor Info'}
            varient={'doctor'}
          />
        )}

        {/* used isScheduling state for doctor appointmnet */}

        {!isScheduling && (
          <View style={Styles.sortContainer}>
            <Text>Sort By</Text>

            <TouchableOpacity
              style={[
                Styles.SortByName,
                filter === 'Doctor' && Styles.activeFilterButton,
              ]}
              onPress={() => handelFilter('Doctor')}
            >
              <Text
                style={[
                  Styles.sortText,
                  filter !== 'Doctor' && { color: '#2260FF' },
                  filter === 'Doctor' && Styles.activeFilterText,
                ]}
              >
                A → Z
              </Text>
            </TouchableOpacity>

            <SocialButton
              Icon={Star}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Rating' && Styles.activeFilterButton,
              ]}
              iconHeight={vs(14)}
              iconWidth={s(14)}
              iconColor={filter === 'Rating' ? '#fff' : '#2260FF'}
              onPress={() => handelFilter('Rating')}
            />

            <SocialButton
              Icon={Heart}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Favorite' && Styles.activeFilterButton,
              ]}
              iconHeight={vs(14)}
              iconWidth={s(14)}
              iconColor={filter === 'Favorite' ? '#fff' : '#2260FF'}
              onPress={() => handelFilter('Favorite')}
            />

            <SocialButton
              Icon={Female}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Female' && Styles.activeFilterButton,
              ]}
              iconHeight={vs(14)}
              iconWidth={s(14)}
              iconColor={filter === 'Female' ? '#fff' : '#2260FF'}
              onPress={() => handelFilter('Female')}
            />

            <SocialButton
              Icon={Male}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Male' && Styles.activeFilterButton,
              ]}
              iconHeight={vs(14)}
              iconWidth={s(14)}
              iconColor={filter === 'Male' ? '#fff' : '#2260FF'}
              onPress={() => handelFilter('Male')}
            />
          </View>
        )}
        {filter === 'Favorite' && (
          <View style={Styles.tabContainer}>
            <TouchableOpacity
              style={[Styles.tab, activeTab === 'doctors' && Styles.activeTab]}
              onPress={() => setActiveTab('doctors')}
            >
              <Text
                style={[
                  Styles.tabText,
                  activeTab === 'doctors' && Styles.activeText,
                ]}
              >
                Doctors
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[Styles.tab, activeTab === 'services' && Styles.activeTab]}
              onPress={() => setActiveTab('services')}
            >
              <Text
                style={[
                  Styles.tabText,
                  activeTab === 'services' && Styles.activeText,
                ]}
              >
                Services
              </Text>
            </TouchableOpacity>
          </View>
        )}
        {doctorInfo ? (
          <DoctorInfo doctor={doctorInfo} onBack={() => setDoctorInfo(null)} />
        ) : (
          <FlatList
            data={activeTab === 'services' ? servicesData : filteredDoctors}
            keyExtractor={item => item.id}
            renderItem={({ item }) =>
              activeTab === 'services' ? (
                <FavServiceItem item={item} />
              ) : (
                <DoctorCard
                  doctor={item}
                  varient={filter}
                  setDoctorInfo={setDoctorInfo}
                />
              )
            }
            style={{
              flex: 1,
              width: '100%',
            }}
            contentContainerStyle={{
              paddingBottom: ms(50),
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
