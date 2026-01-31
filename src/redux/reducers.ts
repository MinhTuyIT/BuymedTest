import AsyncStorage from '@react-native-async-storage/async-storage';
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { combineReducers } from 'redux';
import { PersistConfig, persistReducer } from 'redux-persist';
import autoMergeLevel1 from 'redux-persist/es/stateReconciler/autoMergeLevel1';
import { medicineReducer } from '../modules/medicine';
import { IMedicineState } from '../modules/medicine/models';

const userPersist: PersistConfig<IMedicineState> = {
  key: 'medicine',
  whitelist: ['listMedicines', 'totalOfSku'],
  storage: AsyncStorage,
  stateReconciler: autoMergeLevel1,
};

const reducers = combineReducers({
  medicine: persistReducer(userPersist, medicineReducer),
});

export type RootState = ReturnType<typeof reducers>;

export const selectState: TypedUseSelectorHook<RootState> = useSelector;

export default reducers;
