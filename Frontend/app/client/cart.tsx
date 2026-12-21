import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "@/components/proxi/icons";

import { COLORS, RADIUS, SHADOWS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { MAX_CART_QUANTITY } from "@/features/clients/constants";
import { useCart } from "@/features/clients/context/CartContext";
import { stores } from "@/features/clients/data/mockData";

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const {
    items,
    storeId,
    itemCount,
    subtotal,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  const store = stores.find((item) => item.id === storeId);
  const StoreBadgeIcon = store?.icon;

  const handleClearCart = () => {
    Alert.alert(
      "Vider le panier",
      "Voulez-vous retirer tous les articles de votre panier ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Vider",
          style: "destructive",
          onPress: clearCart,
        },
      ]
    );
  };

  const handleGoToCheckout = () => {
    router.push("/client/checkout");
  };

  if (items.length === 0) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Retour"
          >
            <ArrowLeft size={21} color={COLORS.text.primary} />
          </Pressable>

          <Text style={styles.headerTitle}>Mon panier</Text>

          <View style={styles.iconButtonPlaceholder} />
        </View>

        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <ShoppingBag size={34} color={COLORS.brand.primary} />
          </View>
          <Text style={styles.emptyTitle}>Votre panier est vide</Text>
          <Text style={styles.emptyDescription}>
            Ajoutez des produits depuis un commerce pour passer votre commande.
          </Text>

          <PressableScale
            onPress={() => router.replace("/client/explore")}
            style={styles.emptyButton}
            accessibilityRole="button"
            accessibilityLabel="Explorer les commerces"
          >
            <Text style={styles.emptyButtonText}>Explorer les commerces</Text>
          </PressableScale>
        </View>
      </View>
    );
  }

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

          <Text style={styles.headerTitle}>Mon panier</Text>

          <Pressable
            onPress={handleClearCart}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Vider le panier"
          >
            <Trash2 size={19} color={COLORS.status.error} />
          </Pressable>
        </View>

        {/* Store */}
        {store ? (
          <PressableScale
            onPress={() =>
              router.push({
                pathname: "/client/store/[id]",
                params: { id: String(store.id) },
              })
            }
            style={styles.storeCard}
            accessibilityRole="button"
            accessibilityLabel={`Voir le commerce ${store.name}`}
          >
            <View
              style={[styles.storeIcon, { backgroundColor: store.color }]}
            >
              {StoreBadgeIcon ? (
                <StoreBadgeIcon size={26} color={COLORS.brand.primary} />
              ) : null}
            </View>

            <View style={styles.storeInfo}>
              <Text style={styles.storeLabel}>Commande chez</Text>
              <Text numberOfLines={1} style={styles.storeName}>
                {store.name}
              </Text>
              <Text numberOfLines={1} style={styles.storeMeta}>
                {store.address} · {store.deliveryTime}
              </Text>
            </View>

            <ChevronRight size={18} color={COLORS.text.secondary} />
          </PressableScale>
        ) : null}

        {/* Items */}
        <View style={styles.itemsSection}>
          <Text style={styles.sectionTitle}>
            Articles ({itemCount})
          </Text>

          <View style={styles.itemsList}>
            {items.map(({ product, quantity }) => {
              const canDecrement = quantity > 1;
              const canIncrement = quantity < MAX_CART_QUANTITY;

              return (
                <View key={product.id} style={styles.itemCard}>
                  <View style={styles.itemTop}>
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
                      <Text style={styles.itemUnitPrice}>
                        {product.price} DH / unité
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => removeItem(product.id)}
                      style={styles.removeButton}
                      accessibilityRole="button"
                      accessibilityLabel={`Retirer ${product.name} du panier`}
                    >
                      <Trash2 size={16} color={COLORS.status.error} />
                    </Pressable>
                  </View>

                  <View style={styles.itemBottom}>
                    <View style={styles.quantityControl}>
                      <Pressable
                        onPress={() => decrementItem(product.id)}
                        disabled={!canDecrement}
                        style={[
                          styles.quantityButton,
                          !canDecrement && styles.quantityButtonDisabled,
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={`Diminuer la quantité de ${product.name}`}
                      >
                        <Minus
                          size={15}
                          color={
                            canDecrement
                              ? COLORS.brand.primary
                              : COLORS.text.disabled
                          }
                        />
                      </Pressable>

                      <Text style={styles.quantityValue}>{quantity}</Text>

                      <Pressable
                        onPress={() => incrementItem(product.id)}
                        disabled={!canIncrement}
                        style={[
                          styles.quantityButton,
                          !canIncrement && styles.quantityButtonDisabled,
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={`Augmenter la quantité de ${product.name}`}
                      >
                        <Plus
                          size={15}
                          color={
                            canIncrement
                              ? COLORS.brand.primary
                              : COLORS.text.disabled
                          }
                        />
                      </Pressable>
                    </View>

                    <Text style={styles.itemTotal}>
                      {product.price * quantity} DH
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Sous-total ({itemCount} article{itemCount > 1 ? "s" : ""})
            </Text>
            <Text style={styles.summaryValue}>{subtotal} DH</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>{subtotal} DH</Text>
          </View>

          <Text style={styles.summaryHint}>
            Les frais de livraison seront calculés au paiement.
          </Text>
        </View>
      </ScrollView>

      {/* Sticky footer */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, SPACING.md) },
        ]}
      >
        <View style={styles.footerTotal}>
          <Text style={styles.footerTotalLabel}>Total</Text>
          <Text style={styles.footerTotalValue}>{subtotal} DH</Text>
        </View>

        <PressableScale
          onPress={handleGoToCheckout}
          style={styles.checkoutButton}
          accessibilityRole="button"
          accessibilityLabel="Passer au paiement"
        >
          <Text style={styles.checkoutButtonText}>Passer au paiement</Text>
          <ChevronRight size={18} color="#FFFFFF" />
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 46,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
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
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING["3xl"],
    gap: SPACING.lg,
  },
  storeCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    padding: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  storeIcon: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  storeInfo: {
    flex: 1,
    gap: 3,
  },
  storeLabel: {
    color: COLORS.text.secondary,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  storeName: {
    color: COLORS.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  storeMeta: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
  itemsSection: {
    gap: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 18,
    fontWeight: "800",
  },
  itemsList: {
    gap: SPACING.md,
  },
  itemCard: {
    padding: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.md,
    ...SHADOWS.card,
  },
  itemTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  itemImage: {
    width: 56,
    height: 56,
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
    gap: 4,
  },
  itemName: {
    color: COLORS.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  itemUnitPrice: {
    color: COLORS.text.secondary,
    fontSize: 12,
  },
  removeButton: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.full,
    backgroundColor: "#FCEAEA",
    alignItems: "center",
    justifyContent: "center",
  },
  itemBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  quantityButton: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonDisabled: {
    backgroundColor: COLORS.background.light,
  },
  quantityValue: {
    minWidth: 24,
    textAlign: "center",
    color: COLORS.text.primary,
    fontSize: 15,
    fontWeight: "900",
  },
  itemTotal: {
    color: COLORS.brand.primary,
    fontSize: 15,
    fontWeight: "900",
  },
  summaryCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.sm,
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
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.border.light,
    marginVertical: SPACING.xs,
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
  summaryHint: {
    color: COLORS.text.secondary,
    fontSize: 11,
    marginTop: 2,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.light,
    ...SHADOWS.floating,
  },
  footerTotal: {
    gap: 2,
  },
  footerTotalLabel: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
  footerTotalValue: {
    color: COLORS.text.primary,
    fontSize: 18,
    fontWeight: "900",
  },
  checkoutButton: {
    flex: 1,
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.lg,
  },
  checkoutButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING["2xl"],
  },
  emptyIcon: {
    width: 84,
    height: 84,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    color: COLORS.text.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  emptyDescription: {
    color: COLORS.text.secondary,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: SPACING.sm,
  },
  emptyButton: {
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.full,
  },
  emptyButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
});
