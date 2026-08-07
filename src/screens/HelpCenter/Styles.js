import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import {
  Colors,
  FontSizes,
  fontWeights,
  Radius,
  Spacing,
  VerticalSpacing,
} from '../../constants/GloablStyle';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.Background,
  },
  container: {
    backgroundColor: Colors.Primary,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.jumbo,
  },

  subtitle: {
    fontSize: FontSizes.medium,
    fontFamily: FONTS.REGULAR,
    fontWeight: fontWeights.medium,
    color: Colors.Primary_Light,

    marginBottom: VerticalSpacing.xxxl,
  },

  /* ---------- Tabs ---------- */

  tabContainer: {
    flexDirection: 'row',
    borderRadius: Radius.giant,
    padding: ms(5),
    paddingHorizontal: ms(25),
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
    fontSize: FontSizes.Small,
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },

  activeCategoryText: {
    color: Colors.White,
  },
  /* ---------- FAQ ---------- */

  faqCard: {
    borderRadius: Radius.md,
    marginBottom: VerticalSpacing.xxl,
    paddingHorizontal: Spacing.xl,
  },

  questionRow: {
    flexDirection: 'row',
    width: '100%',
    height: vs(40),
    paddingHorizontal: Spacing.md,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.Input_Background,
    borderRadius: ms(15),
  },

  question: {
    flex: 1,
    color: Colors.Text_Primary,
    fontFamily: FONTS.EXTRALIGHT,
    fontSize: FontSizes.Small,
  },

  answer: {
    marginTop: VerticalSpacing.xl,
    fontSize: FontSizes.Tiny,
    color: Colors.Text_Primary,
    lineHeight: ms(22),
    fontFamily: FONTS.REGULAR,
    paddingHorizontal: Spacing.md,
  },

  /* ---------- Contact ---------- */

  contactCard: {
    borderRadius: Radius.md,

    paddingHorizontal: Spacing.giant,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: VerticalSpacing.xxl,
  },

  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(25),
  },

  iconContainer: {
    width: ms(48),
    height: ms(48),
    borderRadius: Radius.xxl,

    backgroundColor: Colors.Primary_Light,

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: Spacing.xl,
  },

  contactTitle: {
    color: Colors.Text_Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Body,
  },
});

export default styles;
