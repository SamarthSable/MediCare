import { StyleSheet } from 'react-native';
import { ms, vs, s } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  welcomeContainer: {
    width: '100%',
    paddingHorizontal: ms(24),
    // marginTop: vs(30),
  },

  welcomeTitle: {
    fontFamily: FONTS.SEMIBOLD,
    fontSize: ms(28),
    color: '#2260FF',
  },

  welcomeDescription: {
    marginTop: vs(8),
    fontFamily: FONTS.REGULAR,
    fontSize: ms(14),
    color: '#666',
    lineHeight: ms(22),
    // width: s(300),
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
    color: '#000',
    // fontWeight: 'bold',
    fontSize: s(18),
  },

  forgotPassword: {
    alignSelf: 'flex-end',

    fontFamily: FONTS.MEDIUM,
    color: '#2260FF',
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
    color: '#666',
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
    color: '#000',
  },
  loginLink: {
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
  },
});

export default Styles;
