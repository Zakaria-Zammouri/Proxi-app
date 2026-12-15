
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
  ProductCard,
  SectionTitle,
  StoreCard,
} from "@/features/clients/components/ClientUI";
import {
  products,
  stores,
} from "@/features/clients/data/mockData";

export default function FavoritesScreen() {
  const favoriteProducts = products.filter((product) =>
    ["1", "4", "5"].includes(product.id)
  );

  const favoriteStores = stores.slice(0, 2);

  return (
    <ClientScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <Text style={styles.title}>Mes favoris</Text>
          <Text style={styles.subtitle}>
            Retrouvez vos produits et commerces préférés.
          </Text>
        </View>

        <View>
          <SectionTitle title="Produits enregistrés" />
          <View style={styles.productGrid}>
            {favoriteProducts.map((product) => (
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
        </View>

        <View>
          <SectionTitle title="Commerces favoris" />
          <View style={styles.storeList}>
            {favoriteStores.map((store) => (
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
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: SPACING.md,
  },
  storeList: {
    gap: SPACING.md,
  },
});
