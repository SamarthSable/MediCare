import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from 'react-native-config';
import uuid from 'react-native-uuid';

const BASE_URL = `${Config.BASE_URL}/users`;

// Login
export const loginUser = async (email, password) => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Unable to fetch users');
  }

  const users = await response.json();

  const user = users.find(
    item => item.email === email && item.password === password,
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const token = String(uuid.v4());

  const expiresAt = Date.now() + 60 * 60 * 1000;
  // expires after 1 hour

  await AsyncStorage.setItem('token', token);

  await AsyncStorage.setItem('expiresAt', JSON.stringify(expiresAt));

  await AsyncStorage.setItem('user', JSON.stringify(user));

  return {
    token,
    user,
  };
};

// Signup
export const signupUser = async data => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Signup failed');
  }

  const user = await response.json();
  const token = String(uuid.v4());
  const expiresAt = Date.now() + 60 * 60 * 1000;

  await AsyncStorage.setItem('expiresAt', JSON.stringify(expiresAt));
  await AsyncStorage.setItem('token', token);
  await AsyncStorage.setItem('user', JSON.stringify(user));

  return {
    token,
    user,
  };
};

// Restore Session
export const restoreSession = async () => {
  try {
    const token = await AsyncStorage.getItem('token');
    const user = await AsyncStorage.getItem('user');
    const expiresAt = await AsyncStorage.getItem('expiresAt');
    if (!token || !user || !expiresAt) {
      return null;
    }
    if (Date.now() > Number(expiresAt)) {
      await logoutUser();
      return null;
    }

    return {
      token,
      user: JSON.parse(user),
    };
  } catch (error) {
    console.log('Restore Session Error:', error);
    return null;
  }
};

// Logout
export const logoutUser = async () => {
  await AsyncStorage.removeItem('token');
  await AsyncStorage.removeItem('user');
  await AsyncStorage.removeItem('expiresAt');
};

//Delete
export const deleteAccount = async userId => {
  const response = await fetch(`${BASE_URL}/${userId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete account');
  }

  await AsyncStorage.removeItem('token');
  await AsyncStorage.removeItem('user');
  await AsyncStorage.removeItem('expiresAt');

  return true;
};

export const updateProfile = async (userId, userData) => {
  const response = await fetch(`${BASE_URL}/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error('Failed to update profile');
  }

  const updatedUser = await response.json();

  // Update locally stored user
  await AsyncStorage.setItem('user', JSON.stringify(updatedUser));

  return updatedUser;
};
