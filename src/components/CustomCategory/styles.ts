import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  categoryContainer: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },

  categoryActive: {
    backgroundColor: '#0f766e',
  },

  categoryText: {
    color: '#374151',
    fontWeight: '500',
  },

  categoryTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#6b7280',
  },
});

export default styles;
