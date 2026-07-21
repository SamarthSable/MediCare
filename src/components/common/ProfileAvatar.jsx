import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ProfileAvatar() {
  return (
    <View style={styles.container}>
      <View>
        <Image
          source={require('../../assets/images/Doctor1.png')}
          style={styles.image}
        />

        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="create-outline" color="#fff" size={16} />
        </TouchableOpacity>
      </View>

      <Text style={styles.name}>John Doe</Text>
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
    backgroundColor: '#2260FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  name: {
    marginTop: 12,
    fontSize: 26,
    fontWeight: '700',
  },
});
