import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import styles from '../../screens/HelpCenter/Styles';

import DownVector from '../../assets/icons/DownVector.svg';
export default function FAQItem({ item }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.faqCard}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setExpanded(!expanded)}
        style={styles.questionRow}
      >
        <Text style={styles.question}>{item.question}</Text>

        <DownVector />
      </TouchableOpacity>

      {expanded && <Text style={styles.answer}>{item.answer}</Text>}
    </View>
  );
}
