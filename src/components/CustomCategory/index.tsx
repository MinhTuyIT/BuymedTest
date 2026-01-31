import React, { memo } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';
const CATEGORIES = [
  'All',
  'Pain Relief',
  'Antibiotic',
  'Supplement',
  'Allergy',
  'Gastro',
] as const;
type Category = typeof CATEGORIES[number]
interface IProps {
  selected: Category;
  onChangeCategory?:(category: Category)=> void;
}
const CustomCategory = ({ selected, onChangeCategory }: IProps)=>{

  return <View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryContainer}>
      {CATEGORIES.map(category => {
        const isActive = selected === category;
        return (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryItem,
              isActive && styles.categoryActive,
            ]}
            onPress={() => onChangeCategory?.(category)}
          >
            <Text
              style={[
                styles.categoryText,
                isActive && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  </View>;
};

export default memo(CustomCategory);
