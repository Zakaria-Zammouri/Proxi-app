
export type Category = {
  id: string;
  name: string;
  emoji: string;
};

export type Store = {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  description: string;
  address: string;
  distance: string;
  rating: number;
  deliveryTime: string;
  emoji: string;
  color: string;
  isOpen: boolean;
  openingHours: string;
  phone: string;
};

export type Product = {
  id: string;
  storeId: string;
  name: string;
  store: string;
  price: number;
  oldPrice?: number;
  category: string;
  emoji: string;
  color: string;
  description: string;
  isAvailable: boolean;
  isPopular?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type CustomerAddress = {
  id: string;
  label: string;
  address: string;
  city: string;
  instructions?: string;
  isDefault: boolean;
};

export type OrderStatus =
  | "PENDING"
  | "ACCEPTED"
  | "PREPARING"
  | "READY_FOR_PICKUP"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "REJECTED"
  | "CANCELLED";

export type DemoOrder = {
  id: string;
  store: string;
  date: string;
  status: OrderStatus;
  total: number;
  emoji: string;
  statusColor: string;
  statusTextColor: string;
};

export type PaymentMethod = "CASH_ON_DELIVERY" | "CARD_ON_DELIVERY";

export type Order = {
  id: string;
  storeId: string;
  storeName: string;
  items: CartItem[];
  address: CustomerAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
};
