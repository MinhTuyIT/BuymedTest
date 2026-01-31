import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom:0,
  },
  row:{
    flexDirection:'row',
  },

  container: {
    justifyContent:'flex-end',
    alignItems:'flex-end',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    elevation: 6,
  },

  totalText: {
    fontSize: 14,
    color: '#374151',
    flex:1,
  },

  bold: {
    fontWeight: '500',
    color: '#111827',
    minWidth: 150,
  },

  button: {
    backgroundColor: '#0f766e',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 14,
  },

  buttonDisabled: {
    backgroundColor: '#9ca3af',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
export default styles;
