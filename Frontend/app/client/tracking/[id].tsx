import { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, Check, Clock } from "lucide-react-native";

import { COLORS, RADIUS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { useOrders } from "@/features/clients/context/OrdersContext";
import { demoOrders, stores } from "@/features/clients/data/mockData";
import type { OrderStatus } from "@/features/clients/types";
import {
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
  formatOrderDate,
} from "@/features/clients/utils/orders";

const ORDER_STEPS: {
  status: OrderStatus;
  title: string;
  description: string;
}[] = [
  {
    status: "PENDING",
    title: "Commande reçue",
    description: "Votre commande a bien été enregistrée.",
  },
  {
    status: "ACCEPTED",
    title: "Commande acceptée",
    description: "Le commerce a accepté votre commande.",
  },
  {
    status: "PREPARING",
    title: "En préparation",
    description: "Le commerce prépare vos articles.",
  },
  {
    status: "READY_FOR_PICKUP",
    title: "Prête à être récupérée",
    description: "Votre commande est prête pour le livreur.",
  },
  {
    status: "PICKED_UP",
    title: "Récupérée par le livreur",
    description: "Le livreur a récupéré votre commande.",
  },
  {
    status: "IN_TRANSIT",
    title: "En cours de livraison",
    description: "Votre commande est en route vers vous.",
  },
  {
    status: "DELIVERED",
    title: "Livrée",
    description: "Votre commande a été livrée avec succès.",
  },
];

export default function TrackingScreen() {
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

  if (!order && !demoOrder) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top }]}>
        <Text style={styles.notFoundEmoji}>📦</Text>
        <Text style={styles.notFoundTitle}>Commande introuvable</Text>
        <Text style={styles.notFoundDescription}>
          Impossible de suivre cette commande.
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
  const storeEmoji = order ? store?.emoji ?? "🛍️" : demoOrder!.emoji;
  const subtitle = order
    ? formatOrderDate(order.createdAt)
    : demoOrder!.date;

  const currentStepIndex = ORDER_STEPS.findIndex(
    (step) => step.status === status
  );
  const isStopped = status === "REJECTED" || status === "CANCELLED";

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

          <Text style={styles.headerTitle}>Suivi de commande</Text>

          <View style={styles.iconButtonPlaceholder} />
        </View>

        {/* Order summary */}
        <View style={styles.orderCard}>
          <View style={styles.orderTop}>
            <View style={styles.storeIcon}>
              <Text style={styles.storeEmoji}>{storeEmoji}</Text>
            </View>

            <View style={styles.orderInfo}>
              <Text style={styles.storeName}>{storeName}</Text>
              <Text style={styles.orderId}>{orderId}</Text>
              <Text style={styles.orderDate}>{subtitle}</Text>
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
                {ORDER_STATUS_LABELS[status]}
              </Text>
            </View>
          </View>
        </View>

        {isStopped ? (
          <View style={styles.stoppedCard}>
            <Text style={styles.stoppedTitle}>
              Commande {ORDER_STATUS_LABELS[status].toLowerCase()}
            </Text>
            <Text style={styles.stoppedDescription}>
              {status === "CANCELLED"
                ? "Cette commande a été annulée. Contactez le commerce pour plus d'informations."
                : "Le commerce n'a pas pu accepter cette commande."}
            </Text>
          </View>
        ) : (
          <View style={styles.timelineCard}>
            <View style={styles.timelineHeader}>
              <Clock size={17} color={COLORS.brand.primary} />
              <Text style={styles.timelineTitle}>Progression</Text>
            </View>

            {ORDER_STEPS.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isLast = index === ORDER_STEPS.length - 1;
              const lineActive = index < currentStepIndex;

              return (
                <View key={step.status} style={styles.stepRow}>
                  <View style={styles.stepRail}>
                    <View
                      style={[
                        styles.stepDot,
                        isCompleted && styles.stepDotCompleted,
                        isCurrent && styles.stepDotCurrent,
                      ]}
                    >
                      {isCompleted ? (
                        <Check size={13} color="#FFFFFF" />
                      ) : (
                        <Text style={styles.stepDotText}>{index + 1}</Text>
                      )}
                    </View>

                    {!isLast ? (
                      <View
                        style={[
                          styles.stepLine,
                          lineActive && styles.stepLineActive,
                        ]}
                      />
                    ) : null}
                  </View>

                  <View style={styles.stepContent}>
                    <Text
                      style={[
                        styles.stepTitle,
                        isCompleted && styles.stepTitleCompleted,
                      ]}
                    >
                      {step.title}
                    </Text>
                    <Text style={styles.stepDescription}>
                      {step.description}
                    </Text>

                    {isCurrent ? (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentBadgeText}>
                          Étape actuelle
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, SPACING.md) },
        ]}
      >
        <PressableScale
          onPress={() => router.replace("/client/orders")}
          style={styles.ordersButton}
          accessibilityRole="button"
          accessibilityLabel="Retour à mes commandes"
        >
          <Text style={styles.ordersButtonText}>Retour à mes commandes</Text>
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
  storeEmoji: {
    fontSize: 25,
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
  timelineCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  timelineHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  timelineTitle: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  stepRow: {
    flexDirection: "row",
    gap: SPACING.md,
  },
  stepRail: {
    width: 28,
    alignItems: "center",
  },
  stepDot: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border.light,
    backgroundColor: COLORS.background.light,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotCompleted: {
    borderColor: COLORS.brand.primary,
    backgroundColor: COLORS.brand.primary,
  },
  stepDotCurrent: {
    borderWidth: 3,
    borderColor: COLORS.brand.primaryLight,
  },
  stepDotText: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "800",
  },
  stepLine: {
    width: 2,
    flex: 1,
    minHeight: 34,
    backgroundColor: COLORS.border.light,
    marginVertical: 2,
  },
  stepLineActive: {
    backgroundColor: COLORS.brand.primary,
  },
  stepContent: {
    flex: 1,
    paddingBottom: SPACING.lg,
    gap: 3,
  },
  stepTitle: {
    color: COLORS.text.secondary,
    fontSize: 13,
    fontWeight: "800",
  },
  stepTitleCompleted: {
    color: COLORS.text.primary,
  },
  stepDescription: {
    color: COLORS.text.secondary,
    fontSize: 11,
    lineHeight: 16,
  },
  currentBadge: {
    alignSelf: "flex-start",
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.primaryLight,
  },
  currentBadgeText: {
    color: COLORS.brand.primary,
    fontSize: 9,
    fontWeight: "800",
  },
  stoppedCard: {
    padding: SPACING.lg,
    backgroundColor: "#FCEAEA",
    borderRadius: RADIUS.lg,
    gap: SPACING.xs,
  },
  stoppedTitle: {
    color: COLORS.status.error,
    fontSize: 15,
    fontWeight: "900",
  },
  stoppedDescription: {
    color: COLORS.text.secondary,
    fontSize: 12,
    lineHeight: 18,
  },
  footer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.light,
  },
  ordersButton: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.lg,
  },
  ordersButtonText: {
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
