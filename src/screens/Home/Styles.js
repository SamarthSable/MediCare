import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import {
  Colors,
  FontSizes,
  Radius,
  Spacing,
} from '../../constants/GloablStyle';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.Background,
  },
  topContiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: Spacing.jumbo,
    marginBottom: Spacing.xxl,
  },
  topLeft: {
    flexDirection: 'row',
    gap: Spacing.xs,
    alignItems: 'center',
  },
  topRight: {
    flexDirection: 'row',

    gap: ms(2),
  },
  btn: {
    width: Spacing.jumbo,
    height: vs(25),
  },
  search: {
    width: '65%',
    flexDirection: 'row',
    borderRadius: ms(),
  },
  text: {
    fontFamily: FONTS.LIGHT,
    color: Colors.Primary,
  },
  input: {
    height: vs(30),
    borderRadius: Radius.xxxl,
    marginBottom: 0,
  },
  iconContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  emptyList: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(40),
  },

  emptyListText: {
    fontSize: FontSizes.inputTitle,
    color: Colors.Text_Secondary,
  },
});

export default Styles;
