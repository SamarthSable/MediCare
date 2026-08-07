import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import {
  Colors,
  FontSizes,
  Radius,
  Spacing,
  VerticalSpacing,
  fontWeights,
} from '../../constants/GloablStyle';

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: Colors.Primary_Light,
    paddingHorizontal: ms(25),
    paddingVertical: Spacing.xs,
  },

  dateBox: {
    width: ms(45),
    height: vs(60),
    backgroundColor: Colors.Background,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },

  activeDateBox: {
    backgroundColor: Colors.Primary,
  },

  day: {
    fontSize: FontSizes.Heading_Medium,
    fontWeight: fontWeights.medium,
    color: Colors.Text_Primary,
  },

  week: {
    fontSize: FontSizes.Tiny,
    marginTop: VerticalSpacing.xxs,
    color: Colors.Text_Primary,
  },

  activeText: {
    color: Colors.White,
  },

  container: {
    backgroundColor: Colors.Background,
    marginTop: VerticalSpacing.xxl,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    paddingBottom: Spacing.huge,
  },

  header: {
    textAlign: 'center',
    color: Colors.Primary,
    fontWeight: fontWeights.semibold,
  },

  timeline: {
    flexDirection: 'row',
  },

  timeColumn: {
    width: ms(50),
  },

  time: {
    color: Colors.Primary,
    fontSize: FontSizes.Tiny,
    marginVertical: VerticalSpacing.xxs,
  },

  scheduleArea: {
    flex: 1,
    position: 'relative',
  },

  line: {
    borderTopWidth: 1,
    borderColor: Colors.Primary,
    borderStyle: 'dashed',
    marginTop: VerticalSpacing.lg,
  },

  bottomLine: {
    borderTopWidth: 1,
    borderColor: Colors.Primary,
    borderStyle: 'dashed',
    marginTop: vs(80),
  },

  card: {
    position: 'absolute',
    top: VerticalSpacing.xxxl,
    left: 0,
    right: 0,
    backgroundColor: Colors.Primary_Light,
    borderRadius: Radius.sm,
    padding: Spacing.lg,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    color: Colors.Primary,
    fontWeight: fontWeights.bold,
    fontSize: ms(14),
    flex: 1,
  },

  iconRow: {
    flexDirection: 'row',
  },

  icon: {
    marginLeft: Spacing.md,
    color: Colors.Primary,
    fontWeight: fontWeights.bold,
    fontSize: ms(14),
  },

  desc: {
    marginTop: vs(3),
    color: Colors.Text_Primary,
    fontSize: ms(11),
  },
});

export default styles;
