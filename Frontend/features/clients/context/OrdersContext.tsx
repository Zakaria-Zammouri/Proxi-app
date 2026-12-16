import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { Order } from "../types";

type PlaceOrderInput = Omit<Order, "id" | "status" | "createdAt">;

type OrdersContextValue = {
  orders: Order[];
  placeOrder: (input: PlaceOrderInput) => Order;
  getOrder: (orderId: string) => Order | undefined;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

const INITIAL_ORDER_NUMBER = 3;

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const nextOrderNumber = useRef(INITIAL_ORDER_NUMBER);

  const placeOrder = useCallback((input: PlaceOrderInput): Order => {
    const year = new Date().getFullYear();
    const order: Order = {
      ...input,
      id: `PRX-${year}-${String(nextOrderNumber.current).padStart(3, "0")}`,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    nextOrderNumber.current += 1;
    setOrders((current) => [order, ...current]);

    return order;
  }, []);

  const getOrder = useCallback(
    (orderId: string) => orders.find((order) => order.id === orderId),
    [orders]
  );

  const value = useMemo<OrdersContextValue>(
    () => ({ orders, placeOrder, getOrder }),
    [orders, placeOrder, getOrder]
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextValue {
  const context = useContext(OrdersContext);

  if (!context) {
    throw new Error("useOrders doit être utilisé dans un OrdersProvider");
  }

  return context;
}
