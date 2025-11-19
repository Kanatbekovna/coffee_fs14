import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IOrdersState } from "./useOrders.types";

export const useOrders = create<IOrdersState>()(
  persist(
    (set) => ({
      orders: [],
      isPending: false,
      isLoading: false,
      addToOrder: (item) => {
        set((state) => ({
          orders: [...state.orders, { ...item, count: 1 }],
        }));
      },
      removeFromOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((item) => item._id !== id),
        }));
      },
      increase: (id) => {
        set((state) => ({
          orders: state.orders.map((item) =>
            item._id === id ? { ...item, count: item.count! + 1 } : item
          ),
        }));
      },
      decrease: (id) => {
        set((state) => ({
          orders: state.orders.map((item) =>
            item._id === id
              ? {
                  ...item,
                  count: item.count! > 1 ? item.count! - 1 : item.count,
                }
              : item
          ),
        }));
      },
    }),
    {
      name: "orders",
    }
  )
);
