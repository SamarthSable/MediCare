import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SplashScreen from '../screens/Splash/SplashScreen';
import AuthStack from './AuthStack/AuthStack';
import StackNavigator from './MainStack/StackNavigator';

import { restoreSessionThunk } from '../redux/thunks/authThunk';
import { fetchDoctors } from '../redux/thunks/doctorThunk';
import { getAppointmentsThunk } from '../redux/thunks/appointmentThunk';

export default function RootNavigator() {
  const dispatch = useDispatch();

  const { isAuthenticated, loading: authLoading } = useSelector(
    state => state.auth,
  );

  const { loading: doctorLoading } = useSelector(state => state.doctors);
  useEffect(() => {
    dispatch(restoreSessionThunk());
    dispatch(fetchDoctors());
    dispatch(getAppointmentsThunk());
  }, [dispatch]);
  if (authLoading || doctorLoading) {
    return <SplashScreen />;
  }

  return isAuthenticated ? <StackNavigator /> : <AuthStack />;
}
