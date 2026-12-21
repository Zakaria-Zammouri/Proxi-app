import { Bike, ShoppingBag, Store } from "@/components/proxi/icons";

export type UserRole = "Client" | "Commerçant" | "Livreur";

/**
 * Chaque rôle possède son propre espace dans l'application.
 * Les routes sont typées grâce à expo-router (typedRoutes).
 */
export const ROLE_ROUTES = {
  Client: "/client",
  Commerçant: "/commercant",
  Livreur: "/livreur",
} as const satisfies Record<UserRole, string>;

export const ROLES: {
  value: UserRole;
  description: string;
  icon: typeof ShoppingBag;
}[] = [
  {
    value: "Client",
    description: "Je souhaite commander",
    icon: ShoppingBag,
  },
  {
    value: "Commerçant",
    description: "Je souhaite vendre",
    icon: Store,
  },
  {
    value: "Livreur",
    description: "Je souhaite livrer",
    icon: Bike,
  },
];
