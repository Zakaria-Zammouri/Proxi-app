import {
  CartShopping,
  Grid,
  Headphones,
  Pills,
  Shirt,
  Sparkles,
  Utensils,
} from "@/components/proxi/icons";
import type {
  Category,
  Store,
  Product,
  CustomerAddress,
  DemoOrder,
} from "../types";

export type {
  Category,
  Store,
  Product,
  CustomerAddress,
  DemoOrder,
} from "../types";

// --------------------------------------------------
// CATEGORIES
// --------------------------------------------------

export const categories: Category[] = [
  { id: "all", name: "Tout", icon: Grid },
  { id: "food", name: "Restaurants", icon: Utensils },
  { id: "grocery", name: "Épiceries", icon: CartShopping },
  { id: "pharmacy", name: "Pharmacies", icon: Pills },
  { id: "beauty", name: "Beauté", icon: Sparkles },
  { id: "electronics", name: "Tech", icon: Headphones },
  { id: "fashion", name: "Mode", icon: Shirt },
];

// --------------------------------------------------
// STORES
// --------------------------------------------------

export const stores: Store[] = [
  {
    id: "1",
    name: "Le Petit Gourmet",
    category: "Restaurant",
    categoryId: "food",
    description:
      "Découvrez une sélection de burgers, pizzas et plats préparés avec des ingrédients frais.",
    address: "Centre-ville, Oujda",
    distance: "0.8 km",
    rating: 4.8,
    deliveryTime: "20-30 min",
    icon: Utensils,
    color: "#FFF0DF",
    isOpen: true,
    openingHours: "10:00 - 23:00",
    phone: "+212 600 000 001",
  },
  {
    id: "2",
    name: "Marché Frais",
    category: "Épicerie",
    categoryId: "grocery",
    description:
      "Vos produits du quotidien, fruits et légumes frais à proximité.",
    address: "Quartier Al Qods, Oujda",
    distance: "1.2 km",
    rating: 4.7,
    deliveryTime: "15-25 min",
    icon: CartShopping,
    color: "#E8F3EE",
    isOpen: true,
    openingHours: "08:00 - 22:00",
    phone: "+212 600 000 002",
  },
  {
    id: "3",
    name: "Pharmacie Centrale",
    category: "Pharmacie",
    categoryId: "pharmacy",
    description:
      "Produits de pharmacie et de parapharmacie pour vos besoins quotidiens.",
    address: "Boulevard Mohammed V, Oujda",
    distance: "1.5 km",
    rating: 4.9,
    deliveryTime: "20-35 min",
    icon: Pills,
    color: "#EAF2FA",
    isOpen: true,
    openingHours: "09:00 - 21:00",
    phone: "+212 600 000 003",
  },
  {
    id: "4",
    name: "Tech Store",
    category: "Électronique",
    categoryId: "electronics",
    description: "Accessoires, écouteurs et équipements électroniques.",
    address: "Centre commercial, Oujda",
    distance: "2.1 km",
    rating: 4.6,
    deliveryTime: "30-45 min",
    icon: Headphones,
    color: "#F0EAFE",
    isOpen: false,
    openingHours: "10:00 - 20:00",
    phone: "+212 600 000 004",
  },
];

// --------------------------------------------------
// PRODUCTS
// --------------------------------------------------

export const products: Product[] = [
  {
    id: "1",
    storeId: "1",
    name: "Burger Gourmet",
    store: "Le Petit Gourmet",
    price: 45,
    oldPrice: 55,
    category: "food",
    image: require("../../../assets/images/products/burger.jpg"),
    color: "#FFF0DF",
    description:
      "Un burger généreux préparé avec un steak juteux, du bacon, une salade fraîche, des tomates et une sauce maison.",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "2",
    storeId: "1",
    name: "Pizza Margherita",
    store: "Le Petit Gourmet",
    price: 60,
    category: "food",
    image: require("../../../assets/images/products/pizza.jpg"),
    color: "#FCEBE5",
    description:
      "Une pizza traditionnelle au feu de bois avec sauce tomate, mozzarella fondante et basilic frais.",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "3",
    storeId: "1",
    name: "Tacos Poulet",
    store: "Le Petit Gourmet",
    price: 35,
    category: "food",
    image: require("../../../assets/images/products/tacos.jpg"),
    color: "#FFF3E6",
    description:
      "Trois tacos garnis de poulet grillé, oignons frais, coriandre et sauce pimentée.",
    isAvailable: true,
  },
  {
    id: "4",
    storeId: "1",
    name: "Cappuccino",
    store: "Le Petit Gourmet",
    price: 22,
    category: "food",
    image: require("../../../assets/images/products/cafe.jpg"),
    color: "#F6EFE7",
    description:
      "Un cappuccino onctueux préparé avec un espresso serré et une mousse de lait velouté.",
    isAvailable: true,
  },
  {
    id: "5",
    storeId: "2",
    name: "Panier de fruits frais",
    store: "Marché Frais",
    price: 35,
    category: "grocery",
    image: require("../../../assets/images/products/fruits.jpg"),
    color: "#E8F3EE",
    description:
      "Une sélection de fruits frais de saison : fraises, raisin, cerises, abricots et pommes.",
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "6",
    storeId: "2",
    name: "Jus d'orange frais",
    store: "Marché Frais",
    price: 18,
    category: "grocery",
    image: require("../../../assets/images/products/jus-orange.jpg"),
    color: "#FFF2E2",
    description: "Jus d'orange fraîchement pressé, sans sucre ajouté.",
    isAvailable: true,
  },
  {
    id: "7",
    storeId: "2",
    name: "Eau minérale 1,5 L",
    store: "Marché Frais",
    price: 6,
    category: "grocery",
    image: require("../../../assets/images/products/eau.jpg"),
    color: "#EAF4FA",
    description:
      "Bouteille d'eau minérale naturelle de 1,5 L, idéale au quotidien.",
    isAvailable: true,
  },
  {
    id: "8",
    storeId: "2",
    name: "Croissants pur beurre",
    store: "Marché Frais",
    price: 12,
    category: "grocery",
    image: require("../../../assets/images/products/croissant.jpg"),
    color: "#FFF6E5",
    description:
      "Des croissants dorés et feuilletés, préparés avec du beurre fin.",
    isAvailable: true,
  },
  {
    id: "9",
    storeId: "3",
    name: "Crème hydratante",
    store: "Pharmacie Centrale",
    price: 85,
    category: "pharmacy",
    image: require("../../../assets/images/products/creme.jpg"),
    color: "#EAF2FA",
    description:
      "Crème hydratante nourrissante pour le soin quotidien de la peau.",
    isAvailable: true,
  },
  {
    id: "10",
    storeId: "4",
    name: "Casque Bluetooth",
    store: "Tech Store",
    price: 249,
    oldPrice: 299,
    category: "electronics",
    image: require("../../../assets/images/products/casque.jpg"),
    color: "#F0EAFE",
    description:
      "Casque Bluetooth confortable avec une bonne autonomie et un son immersif.",
    isAvailable: true,
    isPopular: true,
  },
];

// --------------------------------------------------
// CUSTOMER ADDRESSES
// --------------------------------------------------

export const customerAddresses: CustomerAddress[] = [
  {
    id: "address-1",
    label: "Maison",
    address: "Quartier Al Qods",
    city: "Oujda",
    instructions: "Près de la boulangerie",
    isDefault: true,
  },
  {
    id: "address-2",
    label: "Travail",
    address: "Centre-ville",
    city: "Oujda",
    isDefault: false,
  },
];

// --------------------------------------------------
// DEMO ORDERS
// --------------------------------------------------

export const demoOrders: DemoOrder[] = [
  {
    id: "PRX-2026-001",
    store: "Le Petit Gourmet",
    date: "Aujourd'hui, 12:30",
    status: "PREPARING",
    total: 85,
    icon: Utensils,
    statusColor: "#FFF3E0",
    statusTextColor: "#E58A1F",
  },
  {
    id: "PRX-2026-002",
    store: "Marché Frais",
    date: "Hier, 16:45",
    status: "DELIVERED",
    total: 120,
    icon: CartShopping,
    statusColor: "#E8F5EE",
    statusTextColor: "#086044",
  },
];
