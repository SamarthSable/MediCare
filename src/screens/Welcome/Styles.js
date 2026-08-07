import { StyleSheet } from 'react-native';
import { FONTS } from '../../constants/Fonts';
import { s, vs, ms } from 'react-native-size-matters';
import {
  Colors,
  FontSizes,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';
const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.White,
  },
  logo: {
    margin: Spacing.xxl,
  },
  title: {
    fontFamily: FONTS.THIN,
    color: Colors.Primary,
    fontSize: FontSizes.Heading_Large,
    // width: s(142),
    // height: vs(42),
    lineHeight: ms(40),
    textAlign: 'center',
    padding: 0,
    margin: 0,
  },
  subtitle: {
    fontFamily: FONTS.SEMIBOLD,
    color: Colors.Primary,
    fontSize: FontSizes.Small,
    marginTop: Spacing.lg,
    width: s(142),
    textAlign: 'center',
  },
  para: {
    width: s(270),
    color: Colors.Black,
    textAlign: 'center',
    marginTop: ms(90),
    marginBottom: Spacing.xl,
    // position: 'absolute',
    // top: vs(400),
    fontFamily: FONTS.LIGHT,
  },

  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.giant,
    paddingTop: vs(150),
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: Spacing.giant,
    paddingBottom: vs(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: Colors.Primary_Light,
  },

  secondaryText: {
    color: Colors.Primary,
  },
});

export default Styles;
