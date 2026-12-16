
import { useMemo, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { COLORS, SPACING } from "@/lib/theme";
import {
  ClientScreen,
  SearchBar,
  CategoryItem,
  ProductCard,
  SectionTitle,
} from "@/features/clients/components/ClientUI";
import {
  categories,
  products,
} from "@/features/clients/data/mockData";

export default function ExploreScreen() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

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
  }, [search, activeCategory]);

  return (
    <ClientScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <Text style={styles.title}>Explorer</Text>
          <Text style={styles.subtitle}>
            Trouvez ce dont vous avez besoin.
          </Text>
        </View>

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Rechercher un produit..."
        />

        <View>
          <SectionTitle title="Filtrer par catégorie" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categories}
          >
            {categories.map((category) => (
              <CategoryItem
                key={category.id}
                emoji={category.emoji}
                name={category.name}
                active={activeCategory === category.id}
                onPress={() => setActiveCategory(category.id)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>Produits disponibles</Text>
          <Text style={styles.resultsCount}>
            {filteredProducts.length} résultat(s)
          </Text>
        </View>

        {filteredProducts.length > 0 ? (
          <View style={styles.productGrid}>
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
          </View>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Text style={styles.emptyTitle}>Aucun résultat</Text>
            <Text style={styles.emptyText}>
              Essayez une autre recherche ou catégorie.
            </Text>
          </View>
        )}
      </ScrollView>
    </ClientScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING["3xl"],
    gap: SPACING.xl,
  },
  heading: {
    gap: 5,
    marginTop: SPACING.sm,
  },
  title: {
    color: COLORS.text.primary,
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: COLORS.text.secondary,
    fontSize: 14,
  },
  categories: {
    gap: SPACING.md,
    paddingVertical: 2,
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resultsTitle: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  resultsCount: {
    color: COLORS.text.secondary,
    fontSize: 12,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: SPACING.md,
  },
  empty: {
    alignItems: "center",
    padding: SPACING["3xl"],
  },
  emptyEmoji: {
    fontSize: 42,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    color: COLORS.text.primary,
    fontSize: 17,
    fontWeight: "800",
  },
  emptyText: {
    color: COLORS.text.secondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: 6,
  },
});
