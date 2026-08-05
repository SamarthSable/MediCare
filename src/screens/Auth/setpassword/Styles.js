import { StyleSheet } from 'react-native';
import { ms, vs, s } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';
import { Colors, FontSizes } from '../../../constants/GloablStyle';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  description: {
    paddingHorizontal: ms(20),
  },
  welcomeContainer: {
    width: '100%',
    paddingHorizontal: ms(24),
    // marginTop: vs(30),
  },

  formContainer: {
    width: '100%',
    paddingHorizontal: ms(24),
    // marginTop: vs(16),
  },

  inputLabel: {
    alignSelf: 'flex-start',
    marginBottom: vs(4),
    fontFamily: FONTS.MEDIUM,
    color: Colors.Text_Primary,
    // fontWeight: 'bold',
    fontSize: FontSizes.Body,
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: vs(30),
    paddingHorizontal: ms(24),
  },
});

export default Styles;
