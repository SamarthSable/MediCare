import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import React, { useCallback, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect, useRoute } from '@react-navigation/native';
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
import { ms } from 'react-native-size-matters';

import { stopScheduling } from '../../redux/slices/appointmentSlice';
import { Colors, CommonSizes } from '../../constants/GloablStyle';

export default function DoctorsScreen() {
  const dispatch = useDispatch();
  const routes = useRoute();
  const { doctors, error } = useSelector(state => state.doctors);
  const { isScheduling } = useSelector(state => state.appointment);

  const [filter, setFilter] = useState('Doctor');
  const [activeTab, setActiveTab] = useState('doctors');
  const [doctorInfo, setDoctorInfo] = useState(null || routes.params?.doctor);
  const filteredDoctors = useMemo(() => {
    switch (filter) {
      case 'Rating':
        return [...doctors].sort((a, b) => b.ratings - a.ratings);

      case 'Male':
        return doctors.filter(d => d.gender === 'male');

      case 'Female':
        return doctors.filter(d => d.gender === 'female');

      case 'Favorite':
        return doctors.filter(d => d.isFav === true);

      case 'Doctor':
      default:
        return [...doctors].sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [doctors, filter]);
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

  function handelFilter(name) {
    setFilter(name);

    setDoctorInfo(null);
    setActiveTab('doctors');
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
                  filter !== 'Doctor' && { color: Colors.Primary },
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
              iconHeight={CommonSizes.Icon_14.height}
              iconWidth={CommonSizes.Icon_14.width}
              iconColor={filter === 'Rating' ? Colors.White : Colors.Primary}
              onPress={() => handelFilter('Rating')}
            />

            <SocialButton
              Icon={Heart}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Favorite' && Styles.activeFilterButton,
              ]}
              iconHeight={CommonSizes.Icon_14.height}
              iconWidth={CommonSizes.Icon_14.width}
              iconColor={filter === 'Favorite' ? Colors.White : Colors.Primary}
              onPress={() => handelFilter('Favorite')}
            />

            <SocialButton
              Icon={Female}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Female' && Styles.activeFilterButton,
              ]}
              iconHeight={CommonSizes.Icon_14.height}
              iconWidth={CommonSizes.Icon_14.width}
              iconColor={filter === 'Female' ? Colors.White : Colors.Primary}
              onPress={() => handelFilter('Female')}
            />

            <SocialButton
              Icon={Male}
              buttonStyle={[
                Styles.buttonStyle,
                filter === 'Male' && Styles.activeFilterButton,
              ]}
              iconHeight={CommonSizes.Icon_14.height}
              iconWidth={CommonSizes.Icon_14.width}
              iconColor={filter === 'Male' ? Colors.White : Colors.Primary}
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
              ...(doctors.length === 0 && {
                flexGrow: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }),
            }}
            ListEmptyComponent={
              <View style={Styles.emptyList}>
                <Text>Add Favorite Doctors</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
