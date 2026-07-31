import { StyleSheet } from 'react-native';
import { FONTS } from '../../constants/Fonts';

const Styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    width: '100%',
    paddingHorizontal: 30,
  },
  readContainer: {
    backgroundColor: '#FFFFFF',
  },

  unreadContainer: {
    backgroundColor: '#CAD6FF',
  },
  buttonStyle: {
    backgroundColor: '#2260FF',
  },
  contentContainer: {
    paddingRight: 12,
    width: '70%',
  },

  title: {
    fontFamily: FONTS.MEDIUM,
    fontSize: 20,
  },
  description: {
    fontFamily: FONTS.EXTRALIGHT,
  },
});

export default Styles;
