import { StyleSheet } from 'react-native';
import { FONTS } from '../../../constants/Fonts';
import { ms } from 'react-native-size-matters';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: ms(20),
    backgroundColor: '#FFFFFF',
  },
  update: {
    fontFamily: FONTS.MEDIUM,
    color: '#A9BCFE',
    fontSize: ms(12),
  },
  heaidng: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(22),
    padding: ms(10),
  },
  para: {
    fontFamily: FONTS.EXTRALIGHT,
    fontSize: ms(16),
    color: '#0000',
  },
});

export default styles;
