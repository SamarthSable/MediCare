import { StyleSheet } from 'react-native';
import { FONTS } from '../../../constants/Fonts';
import {
  Colors,
  FontSizes,
  fontWeights,
  Spacing,
} from '../../../constants/GloablStyle';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.huge,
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
    padding: Spacing.md,
  },
  para: {
    fontFamily: FONTS.EXTRALIGHT,
    fontSize: FontSizes.medium,
    color: Colors.Text_Primary,
  },
});

export default styles;
