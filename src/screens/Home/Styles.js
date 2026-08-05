import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { Colors } from '../../constants/GloablStyle';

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
    paddingHorizontal: ms(30),
    marginBottom: ms(16),
  },
  topLeft: {
    flexDirection: 'row',
    gap: ms(6),
    alignItems: 'center',
  },
  topRight: {
    flexDirection: 'row',

    gap: ms(2),
  },
  btn: {
    width: ms(30),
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
    borderRadius: ms(25),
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
});

export default Styles;
