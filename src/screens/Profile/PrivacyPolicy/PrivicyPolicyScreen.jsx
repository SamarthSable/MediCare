import { View, Text, FlatList } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/common/Header';
import styles from './Styles';
const Policies = [
  'Ut lacinia justo sit amet lorem sodales accumsan. Proin malesuada eleifend fermentum. Donec condimentum, nunc at rhoncus faucibus, ex nisi laoreet ipsum, eu pharetra eros est vitae orci. Morbi quis rhoncus mi. Nullam lacinia ornare accumsan. Duis laoreet, ex eget rutrum pharetra, lectus nisl posuere risus, vel facilisis nisi tellus ac turpis.',
  'Ut lacinia justo sit amet lorem sodales accumsan. Proin malesuada eleifend fermentum. Donec condimentum, nunc at rhoncus faucibus, ex nisi laoreet ipsum, eu pharetra eros est vitae orci. Morbi quis rhoncus mi. Nullam lacinia ornare accumsan. Duis laoreet, ex eget rutrum pharetra, lectus nisl posuere risus, vel facilisis nisi tellus.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent pellentesque congue lorem, vel tincidunt tortor placerat a. Proin ac diam quam. Aenean in sagittis magna, ut feugiat diam.',
  'Nunc auctor tortor in dolor luctus, quis euismod urna tincidunt. Aenean arcu metus, bibendum at rhoncus at, volutpat ut lacus. Morbi pellentesque malesuada eros semper ultrices. Vestibulum lobortis enim vel neque auctor, a ultrices ex placerat. Mauris ut lacinia justo, sed suscipit tortor. Nam egestas nulla posuere neque.',
];
export default function PrivicyPolicyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Header title={'Privacy Policy'} />
      <Text style={styles.update}>Last Updated: 22/07/2026</Text>
      <Text style={styles.para}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
        pellentesque congue lorem, vel tincidunt tortor placerat a. Proin ac
        diam quam. Aenean in sagittis magna, ut feugiat diam. Fusce a
        scelerisque neque, sed accumsan metus.
        {'\n\n'}
        Nunc auctor tortor in dolor luctus, quis euismod urna tincidunt. Aenean
        arcu metus, bibendum at rhoncus at, volutpat ut lacus. Morbi
        pellentesque malesuada eros semper ultrices. Vestibulum lobortis enim
        vel neque auctor, a ultrices ex placerat. Mauris ut lacinia justo, sed
        suscipit tortor. Nam egestas nulla posuere neque tincidunt porta.
      </Text>
      <Text style={styles.heaidng}>Terms & Conditions</Text>
      <FlatList
        data={Policies}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={{ flexDirection: 'row', marginBottom: 10 }}>
            <Text>{index + 1}.</Text>
            <Text style={[{ marginLeft: 8, flex: 1 }, styles.para]}>
              {item}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
