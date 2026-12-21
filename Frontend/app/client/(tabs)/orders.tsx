import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { Clock, PackageCheck, ShoppingBag } from "@/components/proxi/icons";

import { COLORS, RADIUS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { ClientScreen } from "@/features/clients/components/ClientUI";
import { useOrders } from "@/features/clients/context/OrdersContext";
import { demoOrders, stores } from "@/features/clients/data/mockData";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
  formatOrderDate,
} from "@/features/clients/utils/orders";

export default function OrdersScreen() {
  const { orders } = useOrders();

  const openOrder = (orderId: string) => {
    router.push({
      pathname: "/client/order/[id]",
      params: { id: orderId },
    });
  };

  return (
    <ClientScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <Text style={styles.title}>Mes commandes</Text>
          <Text style={styles.subtitle}>
            Suivez vos commandes et retrouvez votre historique.
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <PackageCheck size={25} color={COLORS.brand.primary} />
          </View>
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle}>
              Vos commandes en un seul endroit
            </Text>
            <Text style={styles.summaryDescription}>
              Consultez leur état et leurs détails.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Historique récent</Text>

        {orders.map((order) => {
          const store = stores.find((item) => item.id === order.storeId);
          const StoreIcon = store?.icon ?? ShoppingBag;
          const statusColors = ORDER_STATUS_COLORS[order.status];
          const articleCount = order.items.reduce(
            (count, item) => count + item.quantity,
            0
          );

          return (
            <PressableScale
              key={order.id}
              onPress={() => openOrder(order.id)}
              style={styles.orderCard}
              accessibilityRole="button"
              accessibilityLabel={`Voir la commande ${order.id}`}
            >
              <View style={styles.orderTop}>
                <View style={styles.storeIcon}>
                  <StoreIcon size={24} color={COLORS.brand.primary} />
                </View>

                <View style={styles.orderInfo}>
                  <Text style={styles.storeName}>{order.storeName}</Text>
                  <Text style={styles.orderId}>{order.id}</Text>
                  <Text style={styles.orderDate}>
                    {formatOrderDate(order.createdAt)} · {articleCount}{" "}
                    article{articleCount > 1 ? "s" : ""}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusColors.backgroundColor },
                  ]}
                >
                  <Text
                    style={[styles.statusText, { color: statusColors.color }]}
                  >
                    {ORDER_STATUS_LABELS[order.status]}
                  </Text>
                </View>
              </View>

              <View style={styles.orderDivider} />

              <View style={styles.orderBottom}>
                <View style={styles.totalBlock}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>{order.total} DH</Text>
                </View>

                <View style={styles.orderAction}>
                  <Clock size={14} color={COLORS.brand.primary} />
                  <Text style={styles.orderActionText}>Voir détails</Text>
                </View>
              </View>
            </PressableScale>
          );
        })}

        {demoOrders.map((order) => {
          const OrderIcon = order.icon;

          return (
            <PressableScale
              key={order.id}
              onPress={() => openOrder(order.id)}
              style={styles.orderCard}
              accessibilityRole="button"
              accessibilityLabel={`Voir la commande ${order.id}`}
            >
              <View style={styles.orderTop}>
                <View style={styles.storeIcon}>
                  <OrderIcon size={24} color={COLORS.brand.primary} />
                </View>

              <View style={styles.orderInfo}>
                <Text style={styles.storeName}>{order.store}</Text>
                <Text style={styles.orderId}>{order.id}</Text>
                <Text style={styles.orderDate}>{order.date}</Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: order.statusColor },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: order.statusTextColor },
                  ]}
                >
                  {ORDER_STATUS_LABELS[order.status]}
                </Text>
              </View>
            </View>

            <View style={styles.orderDivider} />

            <View style={styles.orderBottom}>
              <View style={styles.totalBlock}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{order.total} DH</Text>
              </View>

              <View style={styles.orderAction}>
                <Clock size={14} color={COLORS.brand.primary} />
                <Text style={styles.orderActionText}>Voir détails</Text>
              </View>
            </View>
            </PressableScale>
          );
        })}
      </ScrollView>
    </ClientScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING["3xl"],
    gap: SPACING.lg,
  },
  heading: {
    gap: 6,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: COLORS.text.secondary,
    fontSize: 13,
    lineHeight: 20,
  },
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.brand.primaryLight,
    borderRadius: RADIUS.lg,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface.light,
    alignItems: "center",
    justifyContent: "center",
  },
  summaryInfo: {
    flex: 1,
    gap: 4,
  },
  summaryTitle: {
    color: COLORS.brand.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  summaryDescription: {
    color: COLORS.text.secondary,
    fontSize: 12,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 18,
    fontWeight: "800",
    marginTop: SPACING.sm,
  },
  orderCard: {
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  orderTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  storeIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background.light,
    alignItems: "center",
    justifyContent: "center",
  },
  orderInfo: {
    flex: 1,
    gap: 3,
  },
  storeName: {
    color: COLORS.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  orderId: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  orderDate: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
  },
  orderDivider: {
    height: 1,
    backgroundColor: COLORS.border.light,
    marginVertical: SPACING.md,
  },
  orderBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalBlock: {
    gap: 3,
  },
  totalLabel: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  totalValue: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  orderAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  orderActionText: {
    color: COLORS.brand.primary,
    fontSize: 12,
    fontWeight: "800",
  },
});
