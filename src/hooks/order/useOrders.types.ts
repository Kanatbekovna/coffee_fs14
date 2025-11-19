export interface IOrdersState {
  orders: IOrderItem[];
  isPending: boolean;
  isLoading: boolean;
  addToOrder: (item: IOrderItem) => void;
  removeFromOrder: (id: number) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
}

interface IOrderItem {
  _id: number;
  name: string;
  image: string;
  price: number;
  createdAt: string;
  updatedAt: string;
  count?: number;
}
