import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

import Play from '../../assets/icons/Play.svg';
import { Colors, FontSizes } from '../../constants/GloablStyle';

export default function VoiceMessage({ item }) {
  return (
    <View style={styles.container}>
      <View style={styles.voiceCard}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />

        <TouchableOpacity style={styles.playButton}>
          <Play width={18} height={18} color={Colors.Primary} />
        </TouchableOpacity>

        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${item.progress * 100}%`,
                },
              ]}
            />

            <View
              style={[
                styles.progressDot,
                {
                  left: `${item.progress * 100}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.duration}>{item.duration}</Text>
        </View>
      </View>

      <Text style={styles.time}>{item.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    marginBottom: vs(18),
  },

  voiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.Input_Background,
    borderRadius: ms(30),
    paddingHorizontal: ms(12),
    paddingVertical: ms(10),
    width: '75%',
  },

  avatar: {
    width: s(40),
    height: s(40),
    borderRadius: s(20),
  },

  playButton: {
    marginHorizontal: ms(10),
  },

  progressContainer: {
    flex: 1,
  },

  progressTrack: {
    height: 3,
    backgroundColor: Colors.Text_Secondary,
    borderRadius: 3,
    justifyContent: 'center',
  },

  progressFill: {
    height: 3,
    backgroundColor: Colors.Primary,
    borderRadius: 3,
  },

  progressDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.Primary,
    marginLeft: -5,
  },

  duration: {
    marginTop: vs(6),
    alignSelf: 'flex-end',
    color: Colors.Text_Secondary,
    fontFamily: FONTS.REGULAR,
    fontSize: FontSizes.Tiny,
  },

  time: {
    marginTop: vs(4),
    color: Colors.Text_Secondary,
    fontSize: FontSizes.Tiny,
    fontFamily: FONTS.REGULAR,
  },
});
