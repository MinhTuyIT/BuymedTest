import { IActionCallback } from '../base';
export const ROOT_MODULE = 'movie';
export interface IMedicine {
  id: number;
  name: string;
  price: number;
  category: string;
  isPrescription: boolean;
  quantity: number;
}

export interface IMedicineState {
  listMedicines: IMedicine[];
  totalOfSku: number;
}

// Action Saga
export const UPDATE_CART_QUANTITY = `${ROOT_MODULE}/UPDATE_CART_QUANTITY`;

export interface IActionChangeCartQuantityPayload extends IActionCallback {
  id: number;
  quantity: number;
}


