import { StyleSheet } from 'react-native';
import { ms, vs } from 'react-native-size-matters';

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: '#CAD6FF',
    paddingHorizontal: ms(25),
    paddingVertical: ms(6),
  },

  dateBox: {
    width: ms(45),
    height: vs(60),
    backgroundColor: '#fff',
    borderRadius: ms(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: ms(10),
  },

  activeDateBox: {
    backgroundColor: '#2962FF',
  },

  day: {
    fontSize: ms(22),
    fontWeight: '700',
    color: '#000',
  },

  week: {
    fontSize: ms(12),
    marginTop: vs(5),
    color: '#555',
  },

  activeText: {
    color: '#fff',
  },

  container: {
    backgroundColor: '#fff',
    marginTop: vs(15),
    borderRadius: ms(22),
    padding: ms(10),
  },

  header: {
    textAlign: 'center',
    color: '#2962FF',
    fontWeight: '600',
    marginBottom: vs(10),
  },

  timeline: {
    flexDirection: 'row',
  },

  timeColumn: {
    width: ms(50),
  },

  time: {
    color: '#2962FF',
    fontSize: ms(12),
    marginVertical: vs(5),
  },

  scheduleArea: {
    flex: 1,
    position: 'relative',
  },

  line: {
    borderTopWidth: 1,
    borderColor: '#2962FF',
    borderStyle: 'dashed',
    marginTop: vs(10),
  },

  bottomLine: {
    borderTopWidth: 1,
    borderColor: '#2962FF',
    borderStyle: 'dashed',
    marginTop: vs(80),
  },

  card: {
    position: 'absolute',
    top: vs(20),
    left: 0,
    right: 0,
    backgroundColor: '#C9D6FF',
    borderRadius: ms(16),
    padding: ms(12),
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    color: '#2962FF',
    fontWeight: '700',
    fontSize: ms(14),
    flex: 1,
  },

  iconRow: {
    flexDirection: 'row',
  },

  icon: {
    marginLeft: ms(10),
    color: '#2962FF',
    fontWeight: 'bold',
    fontSize: ms(14),
  },

  desc: {
    marginTop: vs(3),
    color: '#444',
    fontSize: ms(11),
  },
});

export default styles;
