import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    margin: 16,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },

  micIcon: {
    fontSize: 16,
    marginLeft: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111',
    marginHorizontal: 5,
  },
});

export default styles;
