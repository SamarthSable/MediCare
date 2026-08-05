import { StyleSheet } from 'react-native';
import { ms, vs, s } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';
import { Colors, FontSizes } from '../../../constants/GloablStyle';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.Background,
  },

  welcomeContainer: {
    width: '100%',
    paddingHorizontal: ms(24),
  },

  formContainer: {
    width: '100%',
    paddingHorizontal: ms(24),
  },

  inputLabel: {
    alignSelf: 'flex-start',
    marginBottom: vs(4),
    fontFamily: FONTS.MEDIUM,
    color: Colors.Text_Primary,

    fontSize: FontSizes.Body,
  },

  forgotPassword: {
    alignSelf: 'flex-end',

    fontFamily: FONTS.MEDIUM,
    color: Colors.Primary,
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: vs(30),
    paddingHorizontal: ms(24),
  },
});

export default Styles;
