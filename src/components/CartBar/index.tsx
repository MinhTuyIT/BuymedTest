import React, { memo, useMemo } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import testIDs from '../../../e2e/testIds';
import { IMedicineState } from '../../modules/medicine/models';
import { RootState } from '../../redux/reducers';
import styles from './styles';
const CartBar = () => {
  const {listMedicines} = useSelector<RootState, IMedicineState>(
    state => state.medicine,
  );
  const insets = useSafeAreaInsets();
  const cartSummary = useMemo(() => {
    const cartItems = listMedicines.filter(p => p.quantity > 0);
    return {
      totalSKUs: cartItems.length,
      totalQuantity: cartItems.reduce((s, i) => s + i.quantity, 0),
      totalAmount: cartItems.reduce((s, i) => s + i.quantity * i.price, 0),
    };
  }, [listMedicines]);
  return (
    <View style={[styles.wrapper]}>
      <View style={[styles.container,{paddingBottom: insets.bottom}]}>
        <View style={styles.row}>
          <Text style={styles.bold}>
            Number of SKUs:
          </Text>
          <Text style={styles.totalText}>
              {cartSummary.totalSKUs}
            </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.bold}>
            Quantity:
          </Text>
          <Text testID={testIDs.QUANTITY} style={styles.totalText}>
            {cartSummary.totalQuantity}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.bold}>
            Total Amount:
          </Text>
          <Text testID={testIDs.TOTAL_PRICE} style={styles.totalText}>
            {cartSummary.totalAmount.toLocaleString()} ₫
          </Text>
        </View>
      </View>
    </View>
  );
};

export default memo(CartBar);
