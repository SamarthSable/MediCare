import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';
import { Colors, FontSizes } from '../../../constants/GloablStyle';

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
    backgroundColor: Colors.modalBackground,
    justifyContent: 'flex-end',
  },

  container: {
    backgroundColor: Colors.Background,
    borderTopLeftRadius: ms(28),
    borderTopRightRadius: ms(28),
    padding: ms(24),
  },

  title: {
    fontSize: FontSizes.Heading_Medium,
    fontFamily: FONTS.MEDIUM,
    textAlign: 'center',
    color: Colors.Primary,
  },

  subtitle: {
    marginTop: vs(12),
    textAlign: 'center',
    color: Colors.Text_Primary,
    fontFamily: FONTS.REGULAR,
    fontSize: FontSizes.medium,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: vs(25),
  },

  cancelButton: {
    width: '47%',
    backgroundColor: Colors.Background,
    borderRadius: ms(30),
    paddingVertical: vs(13),
    alignItems: 'center',
  },

  logoutButton: {
    width: '47%',
    backgroundColor: Colors.Primary,
    borderRadius: ms(30),
    paddingVertical: vs(13),
    alignItems: 'center',
  },

  cancelText: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Body,
  },

  logoutText: {
    color: Colors.White,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Body,
  },
});
