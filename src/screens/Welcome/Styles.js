import { StyleSheet } from 'react-native';
import { FONTS } from '../../constants/Fonts';
import { s, vs, ms } from 'react-native-size-matters';
import { Colors, FontSizes } from '../../constants/GloablStyle';
const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.White,
  },
  logo: {
    margin: ms(16),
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
    marginTop: ms(12),
    width: s(142),
    textAlign: 'center',
  },
  para: {
    width: s(270),
    color: Colors.Black,
    textAlign: 'center',
    marginTop: ms(90),
    marginBottom: ms(15),
    // position: 'absolute',
    // top: vs(400),
    fontFamily: FONTS.LIGHT,
  },

  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: ms(24),
    paddingTop: vs(150),
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: ms(24),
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
