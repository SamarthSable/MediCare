import { View, Text, StyleSheet, Switch } from 'react-native';
import React, { useState } from 'react';
import { ms } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { Colors, Spacing, VerticalSpacing } from '../../constants/GloablStyle';

export default function Notification({ title }) {
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Switch
        trackColor={{ false: Colors.toggel, true: Colors.Text_Secondary }}
        thumbColor={isEnabled ? Colors.Primary : Colors.White}
        onValueChange={toggleSwitch}
        value={isEnabled}
        style={styles.toggle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingHorizontal: Spacing.xxxl,
    paddingVertical: VerticalSpacing.sm,

    alignSelf: 'center',
    marginVertical: VerticalSpacing.sm,
  },
  title: {
    fontSize: ms(20),
    fontFamily: FONTS.REGULAR,
    color: Colors.Text_Primary,
  },
  toggle: {
    transform: [{ scaleX: ms(1.5) }, { scaleY: ms(1.5) }],
  },
});
