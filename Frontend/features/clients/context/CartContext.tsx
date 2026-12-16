import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

import { MAX_CART_QUANTITY } from "../constants";
import type { CartItem, Product } from "../types";

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: "ADD"; product: Product; quantity: number }
  | { type: "REPLACE"; product: Product; quantity: number }
  | { type: "INCREMENT"; productId: string }
  | { type: "DECREMENT"; productId: string }
  | { type: "REMOVE"; productId: string }
  | { type: "CLEAR" };

export type AddToCartResult =
  | { ok: true }
  | { ok: false; reason: "STORE_CONFLICT"; currentStoreId: string };

type CartContextValue = {
  items: CartItem[];
  storeId: string | null;
  itemCount: number;
  subtotal: number;
  addItem: (product: Product, quantity: number) => AddToCartResult;
  replaceCart: (product: Product, quantity: number) => void;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(quantity: number): number {
  return Math.min(
    MAX_CART_QUANTITY,
    Math.max(1, Math.round(quantity))
  );
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === action.product.id
      );

      if (existingIndex === -1) {
        return {
          items: [
            ...state.items,
            {
              product: action.product,
              quantity: clampQuantity(action.quantity),
            },
          ],
        };
      }

      return {
        items: state.items.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                quantity: clampQuantity(item.quantity + action.quantity),
              }
            : item
        ),
      };
    }

    case "REPLACE":
      return {
        items: [
          {
            product: action.product,
            quantity: clampQuantity(action.quantity),
          },
        ],
      };

    case "INCREMENT":
      return {
        items: state.items.map((item) =>
          item.product.id === action.productId
            ? {
                ...item,
                quantity: clampQuantity(item.quantity + 1),
              }
            : item
        ),
      };

    case "DECREMENT":
      return {
        items: state.items.map((item) =>
          item.product.id === action.productId
            ? {
                ...item,
                quantity: clampQuantity(item.quantity - 1),
              }
            : item
        ),
      };

    case "REMOVE":
      return {
        items: state.items.filter(
          (item) => item.product.id !== action.productId
        ),
      };

    case "CLEAR":
      return { items: [] };

    default:
      return state;
  }
}

const initialState: CartState = { items: [] };

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const storeId = state.items[0]?.product.storeId ?? null;

  const addItem = useCallback(
    (product: Product, quantity: number): AddToCartResult => {
      const currentStoreId = state.items[0]?.product.storeId;

      // Panier mono-commerce : on refuse un produit d'un autre commerce.
      if (currentStoreId && currentStoreId !== product.storeId) {
        return {
          ok: false,
          reason: "STORE_CONFLICT",
          currentStoreId,
        };
      }

      dispatch({ type: "ADD", product, quantity });
      return { ok: true };
    },
    [state.items]
  );

  const replaceCart = useCallback((product: Product, quantity: number) => {
    dispatch({ type: "REPLACE", product, quantity });
  }, []);

  const incrementItem = useCallback((productId: string) => {
    dispatch({ type: "INCREMENT", productId });
  }, []);

  const decrementItem = useCallback((productId: string) => {
    dispatch({ type: "DECREMENT", productId });
  }, []);

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: "REMOVE", productId });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  const itemCount = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items]
  );

  const subtotal = useMemo(
    () =>
      state.items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    [state.items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      storeId,
      itemCount,
      subtotal,
      addItem,
      replaceCart,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    }),
    [
      state.items,
      storeId,
      itemCount,
      subtotal,
      addItem,
      replaceCart,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart doit être utilisé dans un CartProvider");
  }

  return context;
}
