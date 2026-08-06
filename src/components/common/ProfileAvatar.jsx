import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Edit from '../../assets/icons/Edit.svg';
import { useSelector } from 'react-redux';
import { Colors } from '../../constants/GloablStyle';
export default function ProfileAvatar() {
  const user = useSelector(state => state.auth.user);
  return (
    <View style={styles.container}>
      <View>
        <Image source={{ uri: user.avatar }} style={styles.image} />

        <TouchableOpacity style={styles.editButton}>
          <Edit />
        </TouchableOpacity>
      </View>

      <Text style={styles.name}>{user.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 25,
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  editButton: {
    position: 'absolute',
    right: 0,
    bottom: 5,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.Primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  name: {
    marginTop: 12,
    fontSize: 26,
    fontWeight: '700',
  },
});
