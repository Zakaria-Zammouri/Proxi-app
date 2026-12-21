
import { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { MapPin, ChevronDown, Bell, ShoppingBag } from "@/components/proxi/icons";
import { COLORS, RADIUS, SPACING } from "@/lib/theme";
import { useCart } from "@/features/clients/context/CartContext";
import {
  ClientScreen,
  SectionTitle,
  SearchBar,
  CategoryItem,
  StoreCard,
  ProductCard,
} from "@/features/clients/components/ClientUI";
import {
  categories,
  products,
  stores,
} from "@/features/clients/data/mockData";

export default function ClientHomeScreen() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const { itemCount } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.store.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <ClientScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.locationBlock}>
            <Text style={styles.eyebrow}>LIVRAISON À</Text>
            <Pressable style={styles.locationRow}>
              <MapPin size={17} color={COLORS.brand.primary} />
              <Text style={styles.locationText}>Oujda, Maroc</Text>
              <ChevronDown size={16} color={COLORS.text.primary} />
            </Pressable>
          </View>

          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push("/client/cart")}
              style={styles.notificationButton}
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

            <Pressable
              style={styles.notificationButton}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Bell size={21} color={COLORS.text.primary} />
              <View style={styles.notificationDot} />
            </Pressable>
          </View>
        </View>

        <View style={styles.welcomeBlock}>
          <Text style={styles.greeting}>Bonjour 👋</Text>
          <Text style={styles.headline}>
            Qu'est-ce qui vous ferait{"\n"}
            <Text style={styles.headlineAccent}>plaisir aujourd'hui ?</Text>
          </Text>
        </View>

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Un produit, une boutique..."
        />

        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <Text style={styles.promoTag}>BIENVENUE SUR PROXI</Text>
            <Text style={styles.promoTitle}>
              Vos commerces{"\n"}à portée de main.
            </Text>
            <Text style={styles.promoDescription}>
              Découvrez les bonnes adresses près de vous.
            </Text>
          </View>
          <Text style={styles.promoEmoji}>🛍️</Text>
          <View style={styles.promoDecoration} />
        </View>

        <View>
          <SectionTitle title="Catégories" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {categories.map((category) => (
              <CategoryItem
                key={category.id}
                icon={category.icon}
                name={category.name}
                active={activeCategory === category.id}
                onPress={() => setActiveCategory(category.id)}
              />
            ))}
          </ScrollView>
        </View>

        <View>
          <SectionTitle
            title="Commerces à proximité"
            action="Tout voir"
            onAction={() => router.push("/client/explore")}
          />
          <View style={styles.storeList}>
            {stores.slice(0, 3).map((store) => (
                  <StoreCard
                    key={store.id}
                    store={store}
                    onPress={() =>
                      router.push({
                        pathname: "/client/store/[id]",
                        params: { id: String(store.id) },
                      })
                    }
                  />
              ))}
          </View>
        </View>

        <View>
          <SectionTitle
            title="Populaires près de vous"
            action="Explorer"
            onAction={() => router.push("/client/explore")}
          />
          {filteredProducts.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onPress={() =>
                    router.push({
                      pathname: "/client/product/[id]",
                      params: { id: String(product.id) },
                    })
                  }
                />
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.noResults}>
              Aucun produit ne correspond à votre recherche.
            </Text>
          )}
        </View>
      </ScrollView>
    </ClientScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING["3xl"],
    gap: SPACING["2xl"],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  locationBlock: {
    gap: 5,
  },
  eyebrow: {
    color: COLORS.text.secondary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  locationText: {
    color: COLORS.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface.light,
    borderWidth: 1,
    borderColor: COLORS.border.light,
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
  notificationDot: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.brand.accent,
    top: 9,
    right: 10,
  },
  welcomeBlock: {
    gap: 7,
  },
  greeting: {
    color: COLORS.text.secondary,
    fontSize: 15,
    fontWeight: "600",
  },
  headline: {
    color: COLORS.text.primary,
    fontSize: 27,
    fontWeight: "900",
    lineHeight: 34,
  },
  headlineAccent: {
    color: COLORS.brand.primary,
  },
  promoBanner: {
    minHeight: 164,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    backgroundColor: COLORS.brand.primary,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  promoContent: {
    flex: 1,
    zIndex: 1,
  },
  promoTag: {
    color: "#C9E8D8",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 9,
  },
  promoTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "900",
    lineHeight: 27,
  },
  promoDescription: {
    color: "#E0F0E7",
    fontSize: 11,
    marginTop: 8,
    maxWidth: 210,
  },
  promoEmoji: {
    fontSize: 55,
    marginLeft: 3,
    zIndex: 1,
  },
  promoDecoration: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(255,255,255,0.08)",
    right: -35,
    bottom: -75,
  },
  horizontalList: {
    gap: SPACING.md,
    paddingVertical: 2,
    paddingRight: SPACING.sm,
  },
  storeList: {
    gap: SPACING.md,
  },
  noResults: {
    color: COLORS.text.secondary,
    fontSize: 13,
    paddingVertical: SPACING.lg,
  },
  bottomNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: SPACING.md,
  },
  bottomNoteEmoji: {
    fontSize: 16,
  },
  bottomNoteText: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
});
