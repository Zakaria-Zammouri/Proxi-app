import type { ImageSourcePropType } from "react-native";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: ImageSourcePropType | null;
  available: boolean;
  stock: number;
};

export const productsData: Product[] = [
  {
    id: 1,
    name: "Burger Gourmet",
    description: "Steak, bacon, cheddar, salade fraîche et sauce maison.",
    price: 45,
    category: "Plats",
    image: require("../../../assets/images/products/burger.jpg"),
    available: true,
    stock: 18,
  },
  {
    id: 2,
    name: "Pizza Margherita",
    description: "Sauce tomate, mozzarella fondante et basilic frais.",
    price: 60,
    category: "Plats",
    image: require("../../../assets/images/products/pizza.jpg"),
    available: true,
    stock: 12,
  },
  {
    id: 3,
    name: "Tacos Poulet",
    description: "Poulet grillé, oignons frais, coriandre et sauce pimentée.",
    price: 35,
    category: "Plats",
    image: require("../../../assets/images/products/tacos.jpg"),
    available: true,
    stock: 25,
  },
  {
    id: 4,
    name: "Croissants pur beurre",
    description: "Lot de croissants dorés et feuilletés au beurre fin.",
    price: 12,
    category: "Boulangerie",
    image: require("../../../assets/images/products/croissant.jpg"),
    available: true,
    stock: 30,
  },
  {
    id: 5,
    name: "Jus d'orange frais",
    description: "Orange pressée du jour, sans sucre ajouté (50 cl).",
    price: 18,
    category: "Boissons",
    image: require("../../../assets/images/products/jus-orange.jpg"),
    available: true,
    stock: 20,
  },
  {
    id: 6,
    name: "Eau minérale 1,5 L",
    description: "Bouteille d'eau minérale naturelle.",
    price: 6,
    category: "Boissons",
    image: require("../../../assets/images/products/eau.jpg"),
    available: true,
    stock: 40,
  },
  {
    id: 7,
    name: "Cappuccino",
    description: "Espresso serré avec une mousse de lait velouté.",
    price: 22,
    category: "Boissons",
    image: require("../../../assets/images/products/cafe.jpg"),
    available: true,
    stock: 15,
  },
  {
    id: 8,
    name: "Panier de fruits frais",
    description: "Sélection de fruits de saison : fraises, raisin, cerises…",
    price: 35,
    category: "Épicerie",
    image: require("../../../assets/images/products/fruits.jpg"),
    available: true,
    stock: 8,
  },
  {
    id: 9,
    name: "Crème hydratante",
    description: "Soin nourrissant pour le visage et les mains.",
    price: 85,
    category: "Soins",
    image: require("../../../assets/images/products/creme.jpg"),
    available: true,
    stock: 6,
  },
  {
    id: 10,
    name: "Casque Bluetooth",
    description: "Casque sans fil confortable avec un son immersif.",
    price: 249,
    category: "Tech",
    image: require("../../../assets/images/products/casque.jpg"),
    available: true,
    stock: 3,
  },
];
