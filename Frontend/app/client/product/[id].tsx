import { useMemo, useState } from "react";
import {
  Alert,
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
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Store as StoreIcon,
  Tag,
} from "lucide-react-native";

import { COLORS, RADIUS, SHADOWS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { MAX_CART_QUANTITY } from "@/features/clients/constants";
import { useCart } from "@/features/clients/context/CartContext";
import {
  categories,
  products,
  stores,
} from "@/features/clients/data/mockData";

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const productId = String(id);
  const { addItem, replaceCart, itemCount } = useCart();

  const [quantity, setQuantity] = useState(1);

  const product = useMemo(
    () => products.find((item) => item.id === productId),
    [productId]
  );

  const store = useMemo(
    () =>
      product ? stores.find((item) => item.id === product.storeId) : undefined,
    [product]
  );

  const category = useMemo(
    () =>
      product
        ? categories.find((item) => item.id === product.category)
        : undefined,
    [product]
  );

  if (!product) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top }]}>
        <Text style={styles.notFoundEmoji}>📦</Text>
        <Text style={styles.notFoundTitle}>Produit introuvable</Text>
        <Text style={styles.notFoundDescription}>
          Ce produit n'existe pas ou n'est plus disponible.
        </Text>

        <Pressable style={styles.backCta} onPress={() => router.back()}>
          <ArrowLeft size={18} color="#FFFFFF" />
          <Text style={styles.backCtaText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const total = product.price * quantity;

  const decreaseQuantity = () =>
    setQuantity((current) => Math.max(1, current - 1));

  const increaseQuantity = () =>
    setQuantity((current) => Math.min(MAX_CART_QUANTITY, current + 1));

  const confirmAddToCart = () => {
    Alert.alert(
      "Ajouté au panier",
      `${quantity} × ${product.name} a été ajouté à votre panier.`,
      [
        { text: "Continuer", style: "cancel" },
        {
          text: "Voir le panier",
          onPress: () => router.push("/client/cart"),
        },
      ]
    );
  };

  const handleAddToCart = () => {
    const result = addItem(product, quantity);

    if (result.ok) {
      confirmAddToCart();
      return;
    }

    const currentStore = stores.find(
      (item) => item.id === result.currentStoreId
    );

    Alert.alert(
      "Changer de commerce",
      `Votre panier contient déjà des produits de ${
        currentStore?.name ?? "un autre commerce"
      }. Voulez-vous le vider pour ajouter ${product.name} ?`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Remplacer",
          style: "destructive",
          onPress: () => {
            replaceCart(product, quantity);
            confirmAddToCart();
          },
        },
      ]
    );
  };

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

          <Text style={styles.headerTitle}>Détail du produit</Text>

          <Pressable
            onPress={() => router.push("/client/cart")}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Ouvrir le panier"
          >
            <ShoppingBag size={21} color={COLORS.text.primary} />
            {itemCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {itemCount > 99 ? "99+" : itemCount}
                </Text>
              </View>
            ) : null}
          </Pressable>
        </View>

        {/* Product hero */}
        <View style={[styles.hero, { backgroundColor: product.color }]}>
          <View style={styles.heroDecorationOne} />
          <View style={styles.heroDecorationTwo} />

          <View style={styles.heroBadges}>
            {product.oldPrice ? (
              <View style={styles.promoBadge}>
                <Tag size={11} color="#FFFFFF" />
                <Text style={styles.promoBadgeText}>
                  -{discountPercent}%
                </Text>
              </View>
            ) : (
              <View />
            )}

            {product.isPopular ? (
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>Populaire</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.heroEmoji}>{product.emoji}</Text>

          {!product.isAvailable && (
            <View style={styles.unavailableOverlay}>
              <Text style={styles.unavailableText}>Indisponible</Text>
            </View>
          )}
        </View>

        {/* Main information */}
        <View style={styles.infoCard}>
          <View style={styles.infoTopRow}>
            {category ? (
              <View style={styles.categoryChip}>
                <Text style={styles.categoryChipEmoji}>
                  {category.emoji}
                </Text>
                <Text style={styles.categoryChipText}>{category.name}</Text>
              </View>
            ) : null}

            <View
              style={[
                styles.stockChip,
                !product.isAvailable && styles.stockChipUnavailable,
              ]}
            >
              <View
                style={[
                  styles.stockDot,
                  {
                    backgroundColor: product.isAvailable
                      ? COLORS.status.success
                      : COLORS.status.error,
                  },
                ]}
              />
              <Text
                style={[
                  styles.stockChipText,
                  !product.isAvailable && styles.stockChipTextUnavailable,
                ]}
              >
                {product.isAvailable ? "Disponible" : "Indisponible"}
              </Text>
            </View>
          </View>

          <Text style={styles.productName}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{product.price} DH</Text>
            {product.oldPrice ? (
              <Text style={styles.oldPrice}>{product.oldPrice} DH</Text>
            ) : null}
          </View>
        </View>

        {/* Store link */}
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
              <Text style={styles.storeEmoji}>{store.emoji}</Text>
            </View>

            <View style={styles.storeInfo}>
              <Text style={styles.storeLabel}>Vendu par</Text>
              <Text numberOfLines={1} style={styles.storeName}>
                {store.name}
              </Text>
              <View style={styles.storeMeta}>
                <StoreIcon size={12} color={COLORS.text.secondary} />
                <Text style={styles.storeMetaText}>
                  {store.isOpen ? "Ouvert" : "Fermé"} · {store.deliveryTime}
                </Text>
              </View>
            </View>

            <ChevronRight size={18} color={COLORS.text.secondary} />
          </PressableScale>
        ) : null}

        {/* Description */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        {/* Quantity */}
        <View style={styles.quantityCard}>
          <View style={styles.quantityInfo}>
            <Text style={styles.sectionTitle}>Quantité</Text>
            <Text style={styles.quantityHint}>
              Maximum {MAX_CART_QUANTITY} articles par produit
            </Text>
          </View>

          <View style={styles.quantityControl}>
            <Pressable
              onPress={decreaseQuantity}
              disabled={quantity <= 1}
              style={[
                styles.quantityButton,
                quantity <= 1 && styles.quantityButtonDisabled,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Diminuer la quantité"
            >
              <Minus
                size={17}
                color={
                  quantity <= 1 ? COLORS.text.disabled : COLORS.brand.primary
                }
              />
            </Pressable>

            <Text style={styles.quantityValue}>{quantity}</Text>

            <Pressable
              onPress={increaseQuantity}
              disabled={quantity >= MAX_CART_QUANTITY}
              style={[
                styles.quantityButton,
                quantity >= MAX_CART_QUANTITY &&
                  styles.quantityButtonDisabled,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Augmenter la quantité"
            >
              <Plus
                size={17}
                color={
                  quantity >= MAX_CART_QUANTITY
                    ? COLORS.text.disabled
                    : COLORS.brand.primary
                }
              />
            </Pressable>
          </View>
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
          <Text style={styles.footerTotalValue}>{total} DH</Text>
        </View>

        <PressableScale
          onPress={handleAddToCart}
          disabled={product.isAvailable === false}
          style={[
            styles.addToCartButton,
            !product.isAvailable && styles.addToCartButtonDisabled,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Ajouter au panier"
        >
          <ShoppingBag size={18} color="#FFFFFF" />
          <Text style={styles.addToCartText}>
            {product.isAvailable
              ? "Ajouter au panier"
              : "Produit indisponible"}
          </Text>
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
  cartBadge: {
    position: "absolute",
    top: -3,
    right: -3,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 4,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  hero: {
    height: 240,
    borderRadius: RADIUS.xl,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },
  heroDecorationOne: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.35)",
    right: -70,
    top: -80,
  },
  heroDecorationTwo: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255,255,255,0.28)",
    left: -55,
    bottom: -65,
  },
  heroBadges: {
    position: "absolute",
    top: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 1,
  },
  promoBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.brand.accent,
    borderRadius: RADIUS.full,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  promoBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  popularBadge: {
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  popularBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },
  heroEmoji: {
    fontSize: 104,
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(32,41,35,0.52)",
    alignItems: "center",
    justifyContent: "center",
  },
  unavailableText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  infoCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.sm,
    ...SHADOWS.card,
  },
  infoTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.brand.primaryLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  categoryChipEmoji: {
    fontSize: 13,
  },
  categoryChipText: {
    color: COLORS.brand.primary,
    fontSize: 11,
    fontWeight: "800",
  },
  stockChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#E8F5EE",
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  stockChipUnavailable: {
    backgroundColor: "#FCEAEA",
  },
  stockDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  stockChipText: {
    color: COLORS.status.success,
    fontSize: 11,
    fontWeight: "800",
  },
  stockChipTextUnavailable: {
    color: COLORS.status.error,
  },
  productName: {
    color: COLORS.text.primary,
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: SPACING.sm,
    marginTop: 2,
  },
  price: {
    color: COLORS.brand.primary,
    fontSize: 24,
    fontWeight: "900",
  },
  oldPrice: {
    color: COLORS.text.secondary,
    fontSize: 14,
    textDecorationLine: "line-through",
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
  storeEmoji: {
    fontSize: 26,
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
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 1,
  },
  storeMetaText: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
  sectionCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  description: {
    color: COLORS.text.secondary,
    fontSize: 13,
    lineHeight: 20,
  },
  quantityCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  quantityInfo: {
    flex: 1,
    gap: 4,
  },
  quantityHint: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  quantityButton: {
    width: 38,
    height: 38,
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
    minWidth: 26,
    textAlign: "center",
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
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
  addToCartButton: {
    flex: 1,
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.lg,
  },
  addToCartButtonDisabled: {
    backgroundColor: COLORS.text.disabled,
  },
  addToCartText: {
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
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
});
