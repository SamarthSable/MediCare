import { StyleSheet } from 'react-native';
import { vs } from 'react-native-size-matters';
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

  formContainer: {
    width: '100%',
    paddingHorizontal: Spacing.giant,
    // marginTop: VerticalSpacing.xl,
  },

  inputLabel: {
    alignSelf: 'flex-start',
    marginBottom: VerticalSpacing.xs,
    fontFamily: FONTS.MEDIUM,
    color: Colors.Text_Primary,
    // fontWeight: 'bold',
    fontSize: FontSizes.Body,
  },

  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: VerticalSpacing.xxxl,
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
  loginLink: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },
  policyContainer: {
    alignItems: 'center',
  },
});

export default Styles;
