import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
  },

  info: {
    flex: 1,
    marginRight: 12,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },

  meta: {
    marginTop: 4,
    color: '#666',
    fontSize: 14,
  },
  containerBadge:{
    height: 18,
    justifyContent:'center',
    alignItems:'center',
    marginBottom:2,
  },

  rxBadge: {
    alignSelf: 'flex-end',
    backgroundColor: '#1e40af',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  rxText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },

  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    overflow: 'hidden',
    height: 32,
  },
  numberQtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    overflow: 'hidden',
    height: 30,
    paddingHorizontal:5,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    height: 32,
    alignItems: 'center',
    // backgroundColor:'red',
  },

  buttonText: {
    fontSize: 18,
    fontWeight: '600',
  },

  quantity: {
    minWidth: 24,
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default styles;
