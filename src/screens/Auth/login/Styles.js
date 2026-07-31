import { StyleSheet } from 'react-native';
import { ms, vs, s } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';
import Colors from '../../../constants/GloablStyle';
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
    color: Colors.PRIMARY,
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
    marginTop: vs(16),
  },

  inputLabel: {
    alignSelf: 'flex-start',
    marginBottom: vs(8),
    fontFamily: FONTS.MEDIUM,
    color: '#000',
    fontWeight: 'bold',
    fontSize: s(20),
  },

  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 4,
    color: Colors.PRIMARY,
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(14),
    textDecorationLine: 'underline',
    textDecorationColor: Colors.PRIMARY,
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: vs(30),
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
  signupLink: {
    color: Colors.PRIMARY,
    fontFamily: FONTS.MEDIUM,
  },
});

export default Styles;
