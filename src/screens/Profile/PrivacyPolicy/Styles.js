import { StyleSheet } from 'react-native';
import { FONTS } from '../../../constants/Fonts';
import { ms } from 'react-native-size-matters';
import { Colors, FontSizes, fontWeights } from '../../../constants/GloablStyle';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: ms(20),
    backgroundColor: Colors.Background,
  },
  update: {
    fontFamily: FONTS.MEDIUM,
    color: Colors.Text_Secondary,
    fontSize: FontSizes.Tiny,
  },
  heaidng: {
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Body,
    fontWeight: fontWeights.medium,
    padding: ms(10),
  },
  para: {
    fontFamily: FONTS.EXTRALIGHT,
    fontSize: FontSizes.medium,
    color: Colors.Text_Primary,
  },
});

export default styles;
