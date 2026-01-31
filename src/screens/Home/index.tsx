import * as React from 'react';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import testIDs from '../../../e2e/testIds';
import CartBar from '../../components/CartBar';
import CustomCategory from '../../components/CustomCategory';
import CustomEmpty from '../../components/CustomEmpty';
import CustomMedicineItem from '../../components/CustomMedicineItem';
import CustomSearchInput from '../../components/SearchInput';
import { useDebounce } from '../../hooks/useDebounce';
import { IMedicineState } from '../../modules/medicine/models';
import { changeCartQuantity } from '../../modules/medicine/reducer';
import { RootState } from '../../redux/reducers';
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

const ListBookedTab = () => {
    const [searchText, setSearchText] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<Category>('All');
    const dispatch = useDispatch();
  const {listMedicines} = useSelector<RootState, IMedicineState>(
    state => state.medicine,
  );
    const debouncedSearchText = useDebounce(searchText, 300);
  const medicines = React.useMemo(()=>{
      if (selectedCategory !== 'All' || debouncedSearchText?.trim() !== ''){
          return listMedicines.filter(item => {
              const matchSearch = item.name
                  .toLowerCase()
                  .includes(debouncedSearchText.toLowerCase());
              const matchCategory =
                  selectedCategory === 'All' ||
                  item.category === selectedCategory;

              return matchSearch && matchCategory;
          });
      }
    return listMedicines;
  }, [listMedicines, debouncedSearchText, selectedCategory]);

  const handleClearText = React.useCallback(()=>{
    setSearchText('');
  },[]);

  const handleChangeQuantityCart = React.useCallback((id: number, quantity: number) => {
    if(quantity >= 0 && quantity <= 99){
        dispatch(changeCartQuantity({id, quantity}));
    }
  }, [dispatch]);

  const handleChangeSelectCategory = React.useCallback((category: Category)=>{
    setSelectedCategory(category);
  },[]);

  const renderEmptyComponent = () => {
    return <CustomEmpty content={'No results'} />;
  };

  const renderItem = React.useCallback(
    ({item}: {item: any}) => (
      <CustomMedicineItem
        item={item}
        onChangeQuantity={handleChangeQuantityCart}
      />
    ),
    [handleChangeQuantityCart],
  );

  const keyExtractor = React.useCallback(
    (item: any) => `medicine_${item.id}`,
    [],
  );

  return (
    <View style={styles.container}>
        <CustomSearchInput value={searchText} onClearText={handleClearText} onChangeText={setSearchText}/>
        <CustomCategory selected={selectedCategory} onChangeCategory={handleChangeSelectCategory}/>
        <FlatList
            data={medicines}
        testID={testIDs.LIST_MEDICINE}
            contentContainerStyle={styles.list}
            ListEmptyComponent={renderEmptyComponent}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
        />
        <CartBar />
    </View>
  );
};

export default ListBookedTab;
