import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes } from '../../constants/GloablStyle';

const { StyleSheet } = require('react-native');

const Styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: Colors.Background },
  container: {
    flex: 1,
    paddingHorizontal: s(10),
  },

  sortContainer: {
    flexDirection: 'row',
    gap: ms(6),
    alignItems: 'center',
    paddingHorizontal: ms(24),
    paddingVertical: ms(10),
  },

  SortByName: {
    backgroundColor: Colors.Primary_Light,
    width: s(50),
    height: vs(21),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: ms(20),
  },
  sortText: {
    color: Colors.White,
    lineHeight: vs(16),
    textAlignVertical: 'center',
  },

  buttonStyle: {
    height: vs(21),
    width: s(22),
  },
  /* ---------- Tabs ---------- */

  tabContainer: {
    flexDirection: 'row',
    borderRadius: ms(30),
    padding: ms(5),
    marginVertical: vs(10),
    gap: 5,
  },

  tab: {
    flex: 1,
    paddingVertical: vs(8),
    alignItems: 'center',
    borderRadius: ms(30),
    backgroundColor: Colors.Primary_Light,
  },

  activeTab: {
    backgroundColor: Colors.Primary,
  },

  tabText: {
    fontSize: FontSizes.Body,
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },

  activeText: {
    color: Colors.White,
  },
  categoryContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',

    marginBottom: vs(15),
    gap: 5,
  },

  categoryTab: {
    paddingHorizontal: ms(16),
    paddingVertical: vs(6),
    borderRadius: ms(20),
    backgroundColor: Colors.Primary_Light,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeCategoryTab: {
    backgroundColor: Colors.Primary,
  },

  categoryText: {
    fontSize: FontSizes.Tiny,
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },

  activeCategoryText: {
    color: Colors.White,
  },
  activeFilterButton: {
    backgroundColor: Colors.Primary,
  },

  activeFilterText: {
    color: Colors.White,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Styles;
