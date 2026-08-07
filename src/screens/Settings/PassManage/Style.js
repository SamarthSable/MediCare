import { StyleSheet } from 'react-native';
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
  },

  formContainer: {
    width: '100%',
    paddingHorizontal: Spacing.giant,
  },

  inputLabel: {
    alignSelf: 'flex-start',
    marginBottom: VerticalSpacing.xs,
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
    marginTop: VerticalSpacing.huge,
    paddingHorizontal: Spacing.giant,
  },
});

export default Styles;
