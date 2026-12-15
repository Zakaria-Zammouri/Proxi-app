import type { OrderStatus } from "../types";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "En attente",
  ACCEPTED: "Acceptée",
  PREPARING: "En préparation",
  READY_FOR_PICKUP: "Prête",
  PICKED_UP: "Récupérée",
  IN_TRANSIT: "En livraison",
  DELIVERED: "Livrée",
  REJECTED: "Refusée",
  CANCELLED: "Annulée",
};

export const ORDER_STATUS_COLORS: Record<
  OrderStatus,
  { backgroundColor: string; color: string }
> = {
  PENDING: { backgroundColor: "#FFF3E0", color: "#E58A1F" },
  ACCEPTED: { backgroundColor: "#EAF2FA", color: "#3978B8" },
  PREPARING: { backgroundColor: "#FFF3E0", color: "#E58A1F" },
  READY_FOR_PICKUP: { backgroundColor: "#E8F3EE", color: "#086044" },
  PICKED_UP: { backgroundColor: "#EAF2FA", color: "#3978B8" },
  IN_TRANSIT: { backgroundColor: "#EAF2FA", color: "#3978B8" },
  DELIVERED: { backgroundColor: "#E8F5EE", color: "#086044" },
  REJECTED: { backgroundColor: "#FCEAEA", color: "#D94B4B" },
  CANCELLED: { backgroundColor: "#FCEAEA", color: "#D94B4B" },
};

const pad = (value: number) => String(value).padStart(2, "0");

export function formatOrderDate(value: string | Date): string {
  const date = typeof value === "string" ? new Date(value) : value;

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const now = new Date();
  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;

  if (sameDay) {
    return `Aujourd'hui, ${time}`;
  }

  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}, ${time}`;
}
