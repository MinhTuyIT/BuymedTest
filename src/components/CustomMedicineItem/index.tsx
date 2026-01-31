import React, { memo, useCallback } from 'react';
import { Text, View } from 'react-native';
import CustomVectorIcon, { VectorIconType } from '../CustomVectorIcon';
import styles from './styles';

import testIDs from '../../../e2e/testIds';
import { IMedicine } from '../../modules/medicine/models';
interface Props {
  item: IMedicine;
  onChangeQuantity: (id: number, quantity: number) => void;
}

const CustomMedicineItem = ({item, onChangeQuantity}: Props) => {
  const handleDecrease = useCallback(() => {
    onChangeQuantity(item.id, item.quantity - 1);
  }, [item.id, item.quantity, onChangeQuantity]);

  const handleIncrease = useCallback(() => {
    onChangeQuantity(item.id, item.quantity + 1);
  }, [item.id, item.quantity, onChangeQuantity]);

  return (
    <View testID={testIDs.LIST_ITEM} style={styles.container}>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{item.name}</Text>
        </View>

        <Text style={styles.meta}>
          {item.price.toLocaleString()}₫ · {item.category}
        </Text>
      </View>
      <View>
        <View style={styles.containerBadge}>
          {item.isPrescription && (
            <View style={styles.rxBadge}>
              <Text style={styles.rxText}>Rx</Text>
            </View>
          )}
        </View>
        <View style={styles.quantityBox}>
          <CustomVectorIcon
            disabled={item.quantity <= 0}
            isButton
            testID={testIDs.DECREASE_CART + item.id}
            viewStyle={styles.button}
            type={VectorIconType.FT}
            name={'minus'}
            onClick={handleDecrease}
          />
          <View style={styles.numberQtyBox}>
            <Text style={styles.quantity}>{item.quantity}</Text>
          </View>
          <CustomVectorIcon
            disabled={item.quantity >= 99}
            isButton
            testID={testIDs.DECREASE_CART + item.id}
            viewStyle={styles.button}
            type={VectorIconType.FT}
            name={'plus'}
            onClick={handleIncrease}
          />
        </View>
      </View>
    </View>
  );
};

export default memo(CustomMedicineItem);
