
import { Stack } from "expo-router";

import { CartProvider } from "@/features/clients/context/CartContext";
import { OrdersProvider } from "@/features/clients/context/OrdersContext";

export default function ClientLayout() {
  return (
    <CartProvider>
      <OrdersProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </OrdersProvider>
    </CartProvider>
  );
}
