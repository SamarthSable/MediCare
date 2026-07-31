import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import SplashScreen from '../screens/Splash/SplashScreen';
import AuthStack from './AuthStack/AuthStack';
import StackNavigator from './MainStack/StackNavigator';

import { restoreSessionThunk } from '../redux/thunks/authThunk';

export default function RootNavigator() {
  const dispatch = useDispatch();

  const { loading, isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(restoreSessionThunk());
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return isAuthenticated ? <StackNavigator /> : <AuthStack />;
}
