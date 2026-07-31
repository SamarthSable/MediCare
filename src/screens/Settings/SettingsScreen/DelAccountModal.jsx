import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';

export default function DelAccountModal({ visible, onCancel, onLogout }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Delete</Text>

          <Text style={styles.subtitle}>
            Are you sure you want to delete your account?
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
              <Text style={styles.logoutText}>Yes, Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#2260FF59',
    justifyContent: 'flex-end',
  },

  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: ms(28),
    borderTopRightRadius: ms(28),
    padding: ms(24),
  },

  title: {
    fontSize: ms(24),
    fontFamily: FONTS.MEDIUM,
    textAlign: 'center',
    color: '#2260FF',
  },

  subtitle: {
    marginTop: vs(12),
    textAlign: 'center',
    color: '#444',
    fontFamily: FONTS.REGULAR,
    fontSize: 16,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vs(25),
  },

  cancelButton: {
    width: '47%',
    backgroundColor: '#EAF0FF',
    borderRadius: ms(30),
    paddingVertical: vs(13),
    alignItems: 'center',
  },

  logoutButton: {
    width: '47%',
    backgroundColor: '#2260FF',
    borderRadius: ms(30),
    paddingVertical: vs(13),
    alignItems: 'center',
  },

  cancelText: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(20),
  },

  logoutText: {
    color: '#fff',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(20),
  },
});
