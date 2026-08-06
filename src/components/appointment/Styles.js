import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';
import { Colors, FontSizes } from '../../constants/GloablStyle';

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: Colors.Primary_Light,
    paddingHorizontal: ms(25),
    paddingVertical: ms(6),
  },

  dateBox: {
    width: ms(45),
    height: vs(60),
    backgroundColor: Colors.Background,
    borderRadius: ms(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: ms(10),
  },

  activeDateBox: {
    backgroundColor: Colors.Primary,
  },

  day: {
    fontSize: FontSizes.Heading_Medium,
    fontWeight: '500',
    color: Colors.Text_Primary,
  },

  week: {
    fontSize: FontSizes.Tiny,
    marginTop: vs(2),
    color: Colors.Text_Primary,
  },

  activeText: {
    color: Colors.White,
  },

  container: {
    backgroundColor: Colors.Background,
    marginTop: vs(15),
    borderRadius: ms(22),
    padding: ms(10),
    paddingBottom: ms(20),
  },

  header: {
    textAlign: 'center',
    color: Colors.Primary,
    fontWeight: '600',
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
    marginVertical: vs(2),
  },

  scheduleArea: {
    flex: 1,
    position: 'relative',
  },

  line: {
    borderTopWidth: 1,
    borderColor: Colors.Primary,
    borderStyle: 'dashed',
    marginTop: vs(10),
  },

  bottomLine: {
    borderTopWidth: 1,
    borderColor: Colors.Primary,
    borderStyle: 'dashed',
    marginTop: vs(80),
  },

  card: {
    position: 'absolute',
    top: vs(20),
    left: 0,
    right: 0,
    backgroundColor: Colors.Primary_Light,
    borderRadius: ms(16),
    padding: ms(12),
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    color: Colors.Primary,
    fontWeight: '700',
    fontSize: ms(14),
    flex: 1,
  },

  iconRow: {
    flexDirection: 'row',
  },

  icon: {
    marginLeft: ms(10),
    color: Colors.Primary,
    fontWeight: 'bold',
    fontSize: ms(14),
  },

  desc: {
    marginTop: vs(3),
    color: Colors.Text_Primary,
    fontSize: ms(11),
  },
});

export default styles;
