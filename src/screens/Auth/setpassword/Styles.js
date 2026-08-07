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
  },
  description: {
    paddingHorizontal: Spacing.huge,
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
    marginTop: VerticalSpacing.huge,
    paddingHorizontal: Spacing.giant,
  },
});

export default Styles;
