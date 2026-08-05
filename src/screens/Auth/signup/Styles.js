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
    marginTop: vs(20),
    paddingHorizontal: ms(24),
  },

  orText: {
    marginVertical: vs(5),
    fontFamily: FONTS.REGULAR,
    color: Colors.Text_Primary,
  },

  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: ms(12),
  },

  signupText: {
    marginTop: vs(20),
    fontFamily: FONTS.REGULAR,
    color: Colors.Text_Primary,
  },
  loginLink: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },
  policyContainer: {
    alignItems: 'center',
  },
});

export default Styles;
