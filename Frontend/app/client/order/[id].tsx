import { useMemo } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  MapPin,
  ShoppingBag,
  Wallet,
} from "@/components/proxi/icons";

import { COLORS, RADIUS, SHADOWS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { useOrders } from "@/features/clients/context/OrdersContext";
import { demoOrders, stores } from "@/features/clients/data/mockData";
import type { PaymentMethod } from "@/features/clients/types";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
  formatOrderDate,
} from "@/features/clients/utils/orders";

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  CASH_ON_DELIVERY: "Paiement à la livraison",
  CARD_ON_DELIVERY: "Carte bancaire à la livraison",
};

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { orders } = useOrders();
  const orderId = String(id);

  const order = useMemo(
    () => orders.find((item) => item.id === orderId),
    [orders, orderId]
  );

  const demoOrder = useMemo(
    () => demoOrders.find((item) => item.id === orderId),
    [orderId]
  );

  const openTracking = () => {
    router.push({
      pathname: "/client/tracking/[id]",
      params: { id: orderId },
    });
  };

  if (!order && !demoOrder) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top }]}>
        <Text style={styles.notFoundEmoji}>📦</Text>
        <Text style={styles.notFoundTitle}>Commande introuvable</Text>
        <Text style={styles.notFoundDescription}>
          Cette commande n'existe pas ou n'est plus disponible.
        </Text>

        <Pressable style={styles.backCta} onPress={() => router.back()}>
          <ArrowLeft size={18} color="#FFFFFF" />
          <Text style={styles.backCtaText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const status = order ? order.status : demoOrder!.status;
  const statusColors = ORDER_STATUS_COLORS[status];

  const store = order
    ? stores.find((item) => item.id === order.storeId)
    : undefined;

  const storeName = order ? order.storeName : demoOrder!.store;
  const StoreIcon = order ? store?.icon ?? ShoppingBag : demoOrder!.icon;
  const createdAtLabel = order
    ? formatOrderDate(order.createdAt)
    : demoOrder!.date;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Retour"
          >
            <ArrowLeft size={21} color={COLORS.text.primary} />
          </Pressable>

          <Text style={styles.headerTitle}>Détail de la commande</Text>

          <View style={styles.iconButtonPlaceholder} />
        </View>

        {/* Order header card */}
        <View style={styles.orderCard}>
          <View style={styles.orderTop}>
            <View style={styles.storeIcon}>
              <StoreIcon size={24} color={COLORS.brand.primary} />
            </View>

            <View style={styles.orderInfo}>
              <Text style={styles.storeName}>{storeName}</Text>
              <Text style={styles.orderId}>{orderId}</Text>
              <Text style={styles.orderDate}>{createdAtLabel}</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Statut actuel</Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: statusColors.backgroundColor },
              ]}
            >
              <Text
                style={[styles.statusText, { color: statusColors.color }]}
              >
                {ORDER_STATUS_LABELS[status]}
              </Text>
            </View>
          </View>
        </View>

        {order ? (
          <>
            {/* Articles */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Articles</Text>

              <View style={styles.card}>
                {order.items.map(({ product, quantity }) => (
                  <View key={product.id} style={styles.itemRow}>
                    <View
                      style={[
                        styles.itemImage,
                        { backgroundColor: product.color },
                      ]}
                    >
                      <Image
                        source={product.image}
                        style={styles.itemPhoto}
                        resizeMode="cover"
                      />
                    </View>

                    <View style={styles.itemInfo}>
                      <Text numberOfLines={1} style={styles.itemName}>
                        {product.name}
                      </Text>
                      <Text style={styles.itemMeta}>
                        {quantity} × {product.price} DH
                      </Text>
                    </View>

                    <Text style={styles.itemTotal}>
                      {product.price * quantity} DH
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Livraison */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Livraison</Text>

              <View style={styles.card}>
                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <MapPin size={18} color={COLORS.brand.primary} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>
                      Adresse · {order.address.label}
                    </Text>
                    <Text style={styles.infoValue}>
                      {order.address.address}, {order.address.city}
                    </Text>
                    {order.address.instructions ? (
                      <Text style={styles.infoHint}>
                        {order.address.instructions}
                      </Text>
                    ) : null}
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                  <View style={styles.infoIcon}>
                    <Wallet size={18} color={COLORS.brand.primary} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Paiement</Text>
                    <Text style={styles.infoValue}>
                      {PAYMENT_LABELS[order.paymentMethod]}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Résumé */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Résumé</Text>

              <View style={styles.card}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Sous-total</Text>
                  <Text style={styles.summaryValue}>
                    {order.subtotal} DH
                  </Text>
                </View>

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>
                    Frais de livraison
                  </Text>
                  <Text style={styles.summaryValue}>
                    {order.deliveryFee} DH
                  </Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryTotalLabel}>Total</Text>
                  <Text style={styles.summaryTotalValue}>
                    {order.total} DH
                  </Text>
                </View>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Résumé</Text>

            <View style={styles.card}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Commerce</Text>
                <Text style={styles.summaryValue}>{storeName}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.summaryTotalLabel}>Total</Text>
                <Text style={styles.summaryTotalValue}>
                  {demoOrder!.total} DH
                </Text>
              </View>

              <Text style={styles.demoHint}>
                Commande de démonstration : le détail des articles n'est pas
                disponible.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Sticky footer */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, SPACING.md) },
        ]}
      >
        <PressableScale
          onPress={openTracking}
          style={styles.trackingButton}
          accessibilityRole="button"
          accessibilityLabel="Suivre ma commande"
        >
          <ShoppingBag size={18} color="#FFFFFF" />
          <Text style={styles.trackingButtonText}>Suivre ma commande</Text>
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background.light,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING["3xl"],
    gap: SPACING.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 46,
  },
  headerTitle: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface.light,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButtonPlaceholder: {
    width: 44,
    height: 44,
  },
  orderCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.md,
    ...SHADOWS.card,
  },
  orderTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  storeIcon: {
    width: 52,
    height: 52,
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
    fontSize: 15,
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
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLORS.border.light,
    paddingTop: SPACING.md,
  },
  statusLabel: {
    color: COLORS.text.secondary,
    fontSize: 12,
    fontWeight: "600",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "800",
  },
  section: {
    gap: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 17,
    fontWeight: "800",
  },
  card: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.md,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  itemImage: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  itemPhoto: {
    width: "100%",
    height: "100%",
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  itemMeta: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  itemTotal: {
    color: COLORS.brand.primary,
    fontSize: 13,
    fontWeight: "900",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.md,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  infoContent: {
    flex: 1,
    gap: 3,
  },
  infoLabel: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
  infoValue: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "700",
  },
  infoHint: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontStyle: "italic",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border.light,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: {
    color: COLORS.text.secondary,
    fontSize: 13,
    fontWeight: "600",
  },
  summaryValue: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  summaryTotalLabel: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  summaryTotalValue: {
    color: COLORS.brand.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  demoHint: {
    color: COLORS.text.secondary,
    fontSize: 11,
    lineHeight: 16,
  },
  footer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.light,
    ...SHADOWS.floating,
  },
  trackingButton: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.lg,
  },
  trackingButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background.light,
    padding: SPACING["2xl"],
  },
  notFoundEmoji: {
    fontSize: 50,
    marginBottom: SPACING.lg,
  },
  notFoundTitle: {
    color: COLORS.text.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  notFoundDescription: {
    color: COLORS.text.secondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  backCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  backCtaText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
});
