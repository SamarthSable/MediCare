import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';
import { Colors, FontSizes, fontWeights } from '../../constants/GloablStyle';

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
    paddingHorizontal: ms(30),
  },

  subtitle: {
    fontSize: FontSizes.medium,
    fontFamily: FONTS.REGULAR,
    fontWeight: fontWeights.medium,
    color: Colors.Primary_Light,

    marginBottom: vs(20),
  },

  /* ---------- Tabs ---------- */

  tabContainer: {
    flexDirection: 'row',
    borderRadius: ms(30),
    padding: ms(5),
    paddingHorizontal: ms(25),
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
    fontSize: FontSizes.Small,
    color: Colors.Primary,
    fontFamily: FONTS.MEDIUM,
  },

  activeCategoryText: {
    color: Colors.White,
  },
  /* ---------- FAQ ---------- */

  faqCard: {
    borderRadius: ms(18),
    marginBottom: vs(15),
    paddingHorizontal: ms(15),
  },

  questionRow: {
    flexDirection: 'row',
    width: '100%',
    height: vs(40),
    paddingHorizontal: ms(10),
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
    marginTop: vs(12),
    fontSize: FontSizes.Tiny,
    color: Colors.Text_Primary,
    lineHeight: ms(22),
    fontFamily: FONTS.REGULAR,
    paddingHorizontal: ms(10),
  },

  /* ---------- Contact ---------- */

  contactCard: {
    borderRadius: ms(18),

    paddingHorizontal: ms(24),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(15),
  },

  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(25),
  },

  iconContainer: {
    width: ms(48),
    height: ms(48),
    borderRadius: ms(24),

    backgroundColor: Colors.Primary_Light,

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: ms(15),
  },

  contactTitle: {
    color: Colors.Text_Primary,
    fontFamily: FONTS.MEDIUM,
    fontSize: FontSizes.Body,
  },
});

export default styles;
