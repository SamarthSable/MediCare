import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { FONTS } from '../../constants/Fonts';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    backgroundColor: '#0578fc',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: ms(20),
  },

  subtitle: {
    fontSize: ms(24),
    fontFamily: FONTS.SEMIBOLD,
    color: '#f7f8f9',

    marginBottom: vs(20),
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
    backgroundColor: '#ECF1FF',
    borderRadius: ms(15),
  },

  question: {
    flex: 1,
    color: '#000',
    fontFamily: FONTS.EXTRALIGHT,
    fontSize: ms(15),
  },

  answer: {
    marginTop: vs(12),
    fontSize: ms(13),
    color: '#707070',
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

    backgroundColor: '#EAF1FF',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: ms(15),
  },

  icon: {
    fontSize: ms(22),
  },

  contactTitle: {
    color: '#000',
    fontFamily: FONTS.MEDIUM,
    fontSize: ms(22),
  },

  arrow: {
    color: '#2260FF',
    fontSize: ms(24),
  },
});

export default styles;
