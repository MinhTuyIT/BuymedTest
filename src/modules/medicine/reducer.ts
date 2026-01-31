import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as IPayloadAction from './models';

const listMedicines: IPayloadAction.IMedicine[] = [{ 'id': 1, 'name': 'Paracetamol 500mg', 'price': 15000, 'category': 'Pain Relief', 'isPrescription': false, quantity: 0},
  { 'id': 2, 'name': 'Amoxicillin 500mg', 'price': 45000, 'category': 'Antibiotic', 'isPrescription': true, quantity: 0 },
  { 'id': 3, 'name': 'Vitamin C 1000mg', 'price': 30000, 'category': 'Supplement', 'isPrescription': false, quantity: 0 },
  { 'id': 4, 'name': 'Cetirizine 10mg', 'price': 20000, 'category': 'Allergy', 'isPrescription': false, quantity: 0 },
  { 'id': 5, 'name': 'Omeprazole 20mg', 'price': 55000, 'category': 'Gastro', 'isPrescription': true, quantity: 0 }];

const initialState: IPayloadAction.IMedicineState = {
  listMedicines: listMedicines,
  totalOfSku: 0,
};

const medicineSlice = createSlice({
  name: 'medicine',
  initialState,
  reducers: {
    changeCartQuantity: (
      state: IPayloadAction.IMedicineState,
      action: PayloadAction<IPayloadAction.IActionChangeCartQuantityPayload>,
    ) => {
      const {id, quantity} = action.payload;
      return {
        ...state,
        listMedicines: state.listMedicines.map((item: IPayloadAction.IMedicine)=>item.id === id ? ({...item, quantity}) : item),
      };
    },
  },
});

export const { changeCartQuantity } =
  medicineSlice.actions;

export const { reducer } = medicineSlice;
