import { useMemo, useState } from "react";
import {
  Alert,
  Image,
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ShoppingBag,
  Star,
  MapPin,
  Clock3,
  Phone,
  ChevronRight,
  Plus,
  Tag,
} from "@/components/proxi/icons";

import { COLORS, RADIUS, SPACING, SHADOWS } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { useCart } from "@/features/clients/context/CartContext";
import type { Product } from "@/features/clients/types";
import {
  categories,
  products,
  stores,
} from "@/features/clients/data/mockData";

export default function StoreDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { addItem, replaceCart, itemCount } = useCart();

  const [activeCategory, setActiveCategory] = useState("all");

  const store = stores.find((item) => item.id === String(id));
  const StoreHeroIcon = store?.icon;

  const storeProducts = useMemo(
    () => products.filter((product) => product.storeId === String(id)),
    [id]
  );

  const storeCategories = useMemo(
    () =>
      categories.filter((category) =>
        storeProducts.some(
          (product) => product.category === category.id
        )
      ),
    [storeProducts]
  );

  const filteredProducts = useMemo(
    () =>
      storeProducts.filter((product) => {
        const matchesCategory =
          activeCategory === "all" ||
          product.category === activeCategory;

        return matchesCategory;
      }),
    [storeProducts, activeCategory]
  );

  const handleQuickAdd = (product: Product) => {
    const result = addItem(product, 1);

    if (result.ok) {
      Alert.alert(
        "Ajouté au panier",
        `${product.name} a été ajouté à votre panier.`,
        [
          { text: "Continuer", style: "cancel" },
          {
            text: "Voir le panier",
            onPress: () => router.push("/client/cart"),
          },
        ]
      );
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
            replaceCart(product, 1);
            Alert.alert(
              "Panier mis à jour",
              `${product.name} a été ajouté à votre panier.`,
              [
                { text: "Continuer", style: "cancel" },
                {
                  text: "Voir le panier",
                  onPress: () => router.push("/client/cart"),
                },
              ]
            );
          },
        },
      ]
    );
  };

  if (!store) {
    return (
      <View style={[styles.notFound, { paddingTop: insets.top }]}>
        <Text style={styles.notFoundEmoji}>🏪</Text>
        <Text style={styles.notFoundTitle}>Commerce introuvable</Text>
        <Text style={styles.notFoundDescription}>
          Ce commerce n'existe pas ou n'est plus disponible.
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={18} color="#FFFFFF" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>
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
            accessibilityLabel="Retour"
          >
            <ArrowLeft size={21} color={COLORS.text.primary} />
          </Pressable>

          <Text style={styles.headerTitle}>Détail du commerce</Text>

          <Pressable
            onPress={() => router.push("/client/cart")}
            style={styles.iconButton}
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

        {/* Store hero */}
        <View style={[styles.hero, { backgroundColor: COLORS.brand.primary }]}>
          <View style={styles.heroDecorationOne} />
          <View style={styles.heroDecorationTwo} />

          <View style={styles.heroTop}>
            <View style={styles.heroBadge}>
              <View
                style={[
                  styles.openDot,
                  { backgroundColor: store.isOpen ? "#65D69A" : "#FFB45E" },
                ]}
              />
              <Text style={styles.heroBadgeText}>
                {store.isOpen ? "Ouvert actuellement" : "Fermé actuellement"}
              </Text>
            </View>

            <View style={styles.heroIconBadge}>
              {StoreHeroIcon ? (
                <StoreHeroIcon size={26} color={COLORS.brand.primary} />
              ) : null}
            </View>
          </View>

          <View style={styles.heroBottom}>
            <Text style={styles.heroCategory}>{store.category}</Text>
            <Text style={styles.heroName}>{store.name}</Text>
            <Text style={styles.heroDescription} numberOfLines={2}>
              {store.description}
            </Text>
          </View>
        </View>

        {/* Main information */}
        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Star
                size={17}
                color={COLORS.brand.accent}
                fill={COLORS.brand.accent}
              />
            </View>
            <Text style={styles.infoValue}>
              {store.rating.toFixed(1)}
            </Text>
            <Text style={styles.infoLabel}>Note</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <MapPin size={17} color={COLORS.brand.primary} />
            </View>
            <Text style={styles.infoValue}>{store.distance}</Text>
            <Text style={styles.infoLabel}>Distance</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Clock3 size={17} color={COLORS.brand.primary} />
            </View>
            <Text style={styles.infoValue}>{store.deliveryTime}</Text>
            <Text style={styles.infoLabel}>Livraison</Text>
          </View>
        </View>

        {/* Store details */}
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <MapPin size={18} color={COLORS.brand.primary} />
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Adresse</Text>
              <Text style={styles.detailValue}>{store.address}</Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Clock3 size={18} color={COLORS.brand.primary} />
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Horaires d'ouverture</Text>
              <Text style={styles.detailValue}>{store.openingHours}</Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Phone size={18} color={COLORS.brand.primary} />
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Téléphone</Text>
              <Text style={styles.detailValue}>{store.phone}</Text>
            </View>
          </View>
        </View>

        {/* Products heading */}
        <View style={styles.productsHeading}>
          <View>
            <Text style={styles.sectionTitle}>Notre sélection</Text>
            <Text style={styles.sectionSubtitle}>
              {storeProducts.length} produit(s) disponible(s)
            </Text>
          </View>

          <View style={styles.productsCount}>
            <ShoppingBag size={14} color={COLORS.brand.primary} />
            <Text style={styles.productsCountText}>
              {storeProducts.length}
            </Text>
          </View>
        </View>

        {/* Categories */}
        {storeCategories.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            <Pressable
              onPress={() => setActiveCategory("all")}
              style={[
                styles.categoryChip,
                activeCategory === "all" && styles.categoryChipActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  activeCategory === "all" && styles.categoryChipTextActive,
                ]}
              >
                Tout
              </Text>
            </Pressable>

            {storeCategories.map((category) => {
              const active = activeCategory === category.id;
              const CategoryIcon = category.icon;

              return (
                <Pressable
                  key={category.id}
                  onPress={() => setActiveCategory(category.id)}
                  style={[
                    styles.categoryChip,
                    active && styles.categoryChipActive,
                  ]}
                >
                  <CategoryIcon
                    size={13}
                    color={
                      active ? COLORS.brand.primary : COLORS.text.secondary
                    }
                  />
                  <Text
                    style={[
                      styles.categoryChipText,
                      active && styles.categoryChipTextActive,
                    ]}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        )}

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <View style={styles.productGrid}>
            {filteredProducts.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <PressableScale
                  onPress={() =>
                    router.push({
                      pathname: "/client/product/[id]",
                      params: { id: String(product.id) },
                    })
                  }
                >
                  <View
                    style={[
                      styles.productImage,
                      { backgroundColor: product.color },
                    ]}
                  >
                    <Image
                      source={product.image}
                      style={styles.productPhoto}
                      resizeMode="cover"
                    />

                    {product.oldPrice ? (
                      <View style={styles.promoBadge}>
                        <Tag size={10} color="#FFFFFF" />
                        <Text style={styles.promoBadgeText}>Promo</Text>
                      </View>
                    ) : null}

                    {!product.isAvailable && (
                      <View style={styles.unavailableOverlay}>
                        <Text style={styles.unavailableText}>
                          Indisponible
                        </Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.productInfo}>
                    <Text
                      numberOfLines={1}
                      style={styles.productName}
                    >
                      {product.name}
                    </Text>

                    <Text
                      numberOfLines={2}
                      style={styles.productDescription}
                    >
                      {product.description}
                    </Text>
                  </View>
                </PressableScale>

                <View style={styles.productBottom}>
                  <View>
                    <Text style={styles.productPrice}>
                      {product.price} DH
                    </Text>

                    {product.oldPrice ? (
                      <Text style={styles.oldPrice}>
                        {product.oldPrice} DH
                      </Text>
                    ) : null}
                  </View>

                  <PressableScale
                    onPress={() => handleQuickAdd(product)}
                    disabled={!product.isAvailable}
                    style={[
                      styles.addButton,
                      !product.isAvailable && styles.addButtonDisabled,
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Ajouter ${product.name} au panier`}
                  >
                    {product.isAvailable ? (
                      <Plus size={18} color="#FFFFFF" />
                    ) : (
                      <ChevronRight
                        size={18}
                        color={COLORS.text.secondary}
                      />
                    )}
                  </PressableScale>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyProducts}>
            <Text style={styles.emptyEmoji}>🛍️</Text>
            <Text style={styles.emptyTitle}>
              Aucun produit pour le moment
            </Text>
            <Text style={styles.emptyDescription}>
              Cette catégorie ne contient pas encore de produits.
            </Text>
          </View>
        )}
      </ScrollView>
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
    minHeight: 220,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  heroDecorationOne: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: "rgba(255,255,255,0.08)",
    right: -55,
    top: -65,
  },
  heroDecorationTwo: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(255,255,255,0.06)",
    right: 65,
    bottom: -85,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "rgba(0,0,0,0.20)",
    borderRadius: RADIUS.full,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  openDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  heroBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
  heroIconBadge: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  heroBottom: {
    gap: 5,
    zIndex: 1,
  },
  heroCategory: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 12,
    fontWeight: "700",
  },
  heroName: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
  },
  heroDescription: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 12,
    lineHeight: 18,
    maxWidth: "90%",
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    ...SHADOWS.card,
  },
  infoItem: {
    flex: 1,
    alignItems: "center",
    gap: 5,
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  infoValue: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "900",
  },
  infoLabel: {
    color: COLORS.text.secondary,
    fontSize: 10,
    fontWeight: "600",
  },
  infoDivider: {
    width: 1,
    height: 48,
    backgroundColor: COLORS.border.light,
  },
  detailsCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.md,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  detailContent: {
    flex: 1,
    gap: 3,
  },
  detailLabel: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
  detailValue: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "700",
  },
  detailDivider: {
    height: 1,
    backgroundColor: COLORS.border.light,
  },
  productsHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: COLORS.text.secondary,
    fontSize: 12,
    marginTop: 4,
  },
  productsCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.brand.primaryLight,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
  },
  productsCountText: {
    color: COLORS.brand.primary,
    fontSize: 12,
    fontWeight: "800",
  },
  categoryList: {
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  categoryChip: {
    minHeight: 39,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface.light,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  categoryChipActive: {
    backgroundColor: COLORS.brand.primary,
    borderColor: COLORS.brand.primary,
  },
  categoryChipText: {
    color: COLORS.text.secondary,
    fontSize: 12,
    fontWeight: "700",
  },
  categoryChipTextActive: {
    color: "#FFFFFF",
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: SPACING.md,
  },
  productCard: {
    width: "48.5%",
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    overflow: "hidden",
    ...SHADOWS.card,
  },
  productPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.985 }],
  },
  productImage: {
    height: 135,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  productPhoto: {
    width: "100%",
    height: "100%",
  },
  promoBadge: {
    position: "absolute",
    top: 9,
    left: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.brand.accent,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  promoBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(32,41,35,0.52)",
    alignItems: "center",
    justifyContent: "center",
  },
  unavailableText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  productInfo: {
    padding: SPACING.md,
    gap: 6,
  },
  productName: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  productDescription: {
    color: COLORS.text.secondary,
    fontSize: 10,
    lineHeight: 15,
    minHeight: 30,
  },
  productBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  productPrice: {
    color: COLORS.brand.primary,
    fontSize: 14,
    fontWeight: "900",
  },
  oldPrice: {
    color: COLORS.text.secondary,
    fontSize: 10,
    textDecorationLine: "line-through",
    marginTop: 2,
  },
  addButton: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonDisabled: {
    backgroundColor: COLORS.border.light,
  },
  emptyProducts: {
    alignItems: "center",
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    padding: SPACING["2xl"],
  },
  emptyEmoji: {
    fontSize: 38,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    color: COLORS.text.primary,
    fontSize: 15,
    fontWeight: "800",
  },
  emptyDescription: {
    color: COLORS.text.secondary,
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  footerNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: SPACING.md,
  },
  footerEmoji: {
    fontSize: 16,
  },
  footerText: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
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
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
});
