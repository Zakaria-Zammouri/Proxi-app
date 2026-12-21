
import {
  View,
  Text,
  Image,
  Pressable,
  TextInput,
  StyleSheet,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ComponentType } from "react";
import { Search, MapPin, Star, Clock, ChevronRight } from "@/components/proxi/icons";
import type { IconProps } from "@/components/proxi/icons";
import { COLORS, RADIUS, SPACING, SHADOWS } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import type { Product, Store } from "../data/mockData";

export function ClientScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>{children}</View>
  );
}

export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} style={styles.sectionAction}>
          <Text style={styles.sectionActionText}>{action}</Text>
          <ChevronRight size={16} color={COLORS.brand.primary} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = "Rechercher un produit ou une boutique...",
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <View style={styles.searchBar}>
      <Search size={20} color={COLORS.text.secondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.text.secondary}
        style={styles.searchInput}
        returnKeyType="search"
        accessibilityLabel="Rechercher"
      />
    </View>
  );
}

export function CategoryItem({
  icon: Icon,
  name,
  active = false,
  onPress,
}: {
  icon: ComponentType<IconProps>;
  name: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <PressableScale
      onPress={onPress}
      style={[styles.categoryItem, active && styles.categoryItemActive]}
    >
      <Icon
        size={22}
        color={active ? COLORS.brand.primary : COLORS.text.secondary}
      />
      <Text
        style={[
          styles.categoryName,
          active && styles.categoryNameActive,
        ]}
      >
        {name}
      </Text>
    </PressableScale>
  );
}

export function StoreCard({
  store,
  onPress,
  style,
}: {
  store: Store;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const StoreIcon = store.icon;

  return (
    <PressableScale onPress={onPress} style={[styles.storeCard, style]}>
      <View style={[styles.storeImage, { backgroundColor: store.color }]}>
        <StoreIcon size={32} color={COLORS.brand.primary} />
        {!store.isOpen && (
          <View style={styles.closedOverlay}>
            <Text style={styles.closedText}>Fermé</Text>
          </View>
        )}
      </View>

      <View style={styles.storeInfo}>
        <Text style={styles.storeName}>{store.name}</Text>
        <Text style={styles.storeCategory}>{store.category}</Text>

        <View style={styles.storeMeta}>
          <Star size={13} color={COLORS.brand.accent} fill={COLORS.brand.accent} />
          <Text style={styles.metaText}>{store.rating.toFixed(1)}</Text>
          <Text style={styles.metaDot}>·</Text>
          <MapPin size={13} color={COLORS.text.secondary} />
          <Text style={styles.metaText}>{store.distance}</Text>
        </View>

        <View style={styles.deliveryMeta}>
          <Clock size={13} color={COLORS.brand.primary} />
          <Text style={styles.deliveryText}>{store.deliveryTime}</Text>
        </View>
      </View>

      <ChevronRight size={18} color={COLORS.text.secondary} />
    </PressableScale>
  );
}

export function ProductCard({
  product,
  onPress,
}: {
  product: Product;
  onPress?: () => void;
}) {
  return (
    <PressableScale onPress={onPress} style={styles.productCard}>
      <View style={[styles.productImage, { backgroundColor: product.color }]}>
        <Image
          source={product.image}
          style={styles.productPhoto}
          resizeMode="cover"
        />
        {product.oldPrice ? (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>Promo</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.productInfo}>
        <Text numberOfLines={1} style={styles.productName}>
          {product.name}
        </Text>
        <Text numberOfLines={1} style={styles.productStore}>
          {product.store}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>{product.price} DH</Text>
          {product.oldPrice ? (
            <Text style={styles.oldPrice}>{product.oldPrice} DH</Text>
          ) : null}
        </View>
      </View>
    </PressableScale>
  );
}

export function EmptyState({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyEmoji}>{emoji}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDescription}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background.light,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 19,
    fontWeight: "800",
  },
  sectionAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  sectionActionText: {
    color: COLORS.brand.primary,
    fontSize: 13,
    fontWeight: "700",
  },
  searchBar: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: 14,
  },
  categoryItem: {
    width: 76,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: 7,
  },
  categoryItemActive: {
    backgroundColor: COLORS.brand.primaryLight,
    borderColor: COLORS.brand.primary,
  },
  categoryName: {
    fontSize: 11,
    color: COLORS.text.secondary,
    fontWeight: "600",
    textAlign: "center",
  },
  categoryNameActive: {
    color: COLORS.brand.primary,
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
    ...SHADOWS.card,
  },
  storeImage: {
    width: 76,
    height: 76,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  storeInfo: {
    flex: 1,
    gap: 4,
  },
  storeName: {
    fontSize: 15,
    color: COLORS.text.primary,
    fontWeight: "800",
  },
  storeCategory: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  storeMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "600",
  },
  metaDot: {
    color: COLORS.text.secondary,
  },
  deliveryMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  deliveryText: {
    color: COLORS.brand.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  closedOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(32,41,35,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  closedText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  productCard: {
    width: 164,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    overflow: "hidden",
  },
  productImage: {
    height: 126,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  productPhoto: {
    width: "100%",
    height: "100%",
  },
  discountBadge: {
    position: "absolute",
    top: 9,
    left: 9,
    backgroundColor: COLORS.brand.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  discountText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
  },
  productInfo: {
    padding: SPACING.md,
    gap: 5,
  },
  productName: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  productStore: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 3,
  },
  productPrice: {
    color: COLORS.brand.primary,
    fontSize: 14,
    fontWeight: "900",
  },
  oldPrice: {
    color: COLORS.text.secondary,
    fontSize: 11,
    textDecorationLine: "line-through",
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING["3xl"],
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  emptyEmoji: {
    fontSize: 42,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: 17,
    color: COLORS.text.primary,
    fontWeight: "800",
    marginBottom: SPACING.xs,
  },
  emptyDescription: {
    color: COLORS.text.secondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },
});
