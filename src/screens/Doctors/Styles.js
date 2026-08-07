import { ms, s, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import {
  Colors,
  FontSizes,
  Radius,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';

const { StyleSheet } = require('react-native');

const Styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: Colors.Background },
  container: {
    flex: 1,
    paddingHorizontal: s(10),
  },

  sortContainer: {
    flexDirection: 'row',
    gap: Spacing.xs,
    alignItems: 'center',
    paddingHorizontal: Spacing.giant,
    paddingVertical: Spacing.md,
  },

  SortByName: {
    backgroundColor: Colors.Primary_Light,
    width: s(50),
    height: vs(21),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Radius.lg,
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
    borderRadius: Radius.giant,
    padding: ms(5),
    marginVertical: VerticalSpacing.lg,
    gap: 5,
  },

  tab: {
    flex: 1,
    paddingVertical: VerticalSpacing.md,
    alignItems: 'center',
    borderRadius: Radius.giant,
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

    marginBottom: VerticalSpacing.xxl,
    gap: 5,
  },

  categoryTab: {
    paddingHorizontal: Spacing.xxl,
    paddingVertical: VerticalSpacing.sm,
    borderRadius: Radius.lg,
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
