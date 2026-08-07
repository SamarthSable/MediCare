import { StyleSheet } from 'react-native';
import { ms, vs, s } from 'react-native-size-matters';
import { FONTS } from '../../../constants/Fonts';
import {
  Colors,
  FontSizes,
  Spacing,
  VerticalSpacing,
} from '../../../constants/GloablStyle';
const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.Background,
  },

  welcomeContainer: {
    width: '100%',
    paddingHorizontal: Spacing.giant,
    // marginTop: VerticalSpacing.huge,
  },

  welcomeTitle: {
    fontFamily: FONTS.SEMIBOLD,
    fontSize: ms(28),
    color: Colors.Primary,
  },

  welcomeDescription: {
    marginTop: VerticalSpacing.md,
    fontFamily: FONTS.REGULAR,
    fontSize: FontSizes.Small,
    color: Colors.Text_Primary,
    lineHeight: ms(22),
    // width: s(300),
  },

  formContainer: {
    width: '100%',
    paddingHorizontal: Spacing.giant,
    marginTop: vs(16),
  },

  inputLabel: {
    alignSelf: 'flex-start',
    marginBottom: VerticalSpacing.md,
    fontFamily: FONTS.MEDIUM,
    color: Colors.Text_Primary,
    fontWeight: 'bold',
    fontSize: s(20),
  },

  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 4,
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Small,
    textDecorationLine: 'underline',
    textDecorationColor: Colors.Primary,
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: VerticalSpacing.huge,
    paddingHorizontal: Spacing.giant,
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
    gap: Spacing.lg,
  },

  signupText: {
    marginTop: VerticalSpacing.xxxl,
    fontFamily: FONTS.REGULAR,
    color: Colors.Text_Primary,
  },
  signupLink: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },
});

export default Styles;
