import { StyleSheet } from 'react-native';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes } from '../../constants/GloablStyle';

const Styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    width: '100%',
    paddingHorizontal: 30,
  },
  readContainer: {
    backgroundColor: Colors.Background,
  },

  unreadContainer: {
    backgroundColor: Colors.Primary_Light,
  },
  buttonStyle: {
    backgroundColor: Colors.Primary,
  },
  contentContainer: {
    paddingRight: 12,
    width: '70%',
  },

  title: {
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Body,
  },
  description: {
    fontFamily: FONTS.EXTRALIGHT,
  },
});

export default Styles;
