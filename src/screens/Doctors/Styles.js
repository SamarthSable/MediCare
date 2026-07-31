import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

const { StyleSheet } = require('react-native');
const { defaultLocale } = require('yup');

const Styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#FFFFFF' },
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
    backgroundColor: '#CAD6FF',
    width: s(50),
    height: vs(21),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: ms(20),
  },
  sortText: {
    color: '#fff',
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
    backgroundColor: '#CAD6FF',
  },

  activeTab: {
    backgroundColor: '#2260FF',
  },

  tabText: {
    fontSize: ms(20),
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
  },

  activeText: {
    color: '#fff',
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
    paddingVertical: vs(6), // Smaller height
    borderRadius: ms(20),
    backgroundColor: '#CAD6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeCategoryTab: {
    backgroundColor: '#2260FF',
  },

  categoryText: {
    fontSize: ms(13), // Slightly smaller text
    color: '#2260FF',
    fontFamily: FONTS.MEDIUM,
  },

  activeCategoryText: {
    color: '#fff',
  },
  activeFilterButton: {
    backgroundColor: '#2260FF',
  },

  activeFilterText: {
    color: '#fff',
  },
});

export default Styles;
