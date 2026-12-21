import { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Banknote,
  Check,
  CreditCard,
  MapPin,
  Plus,
  ShoppingBag,
} from "@/components/proxi/icons";

import { COLORS, RADIUS, SHADOWS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { DELIVERY_FEE } from "@/features/clients/constants";
import { useCart } from "@/features/clients/context/CartContext";
import { useOrders } from "@/features/clients/context/OrdersContext";
import { customerAddresses, stores } from "@/features/clients/data/mockData";
import type {
  CustomerAddress,
  Order,
  PaymentMethod,
} from "@/features/clients/types";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  description: string;
  icon: typeof Banknote;
}[] = [
  {
    id: "CASH_ON_DELIVERY",
    title: "Paiement à la livraison",
    description: "Payez en espèces lorsque vous recevez votre commande.",
    icon: Banknote,
  },
  {
    id: "CARD_ON_DELIVERY",
    title: "Carte bancaire à la livraison",
    description: "Payez par carte bancaire lors de la livraison.",
    icon: CreditCard,
  },
];

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  CASH_ON_DELIVERY: "Paiement à la livraison",
  CARD_ON_DELIVERY: "Carte bancaire à la livraison",
};

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { items, storeId, itemCount, subtotal, clearCart } = useCart();
  const { placeOrder } = useOrders();

  const [addresses, setAddresses] =
    useState<CustomerAddress[]>(customerAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState(
    customerAddresses.find((address) => address.isDefault)?.id ??
      customerAddresses[0]?.id ??
      ""
  );
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("CASH_ON_DELIVERY");

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newInstructions, setNewInstructions] = useState("");

  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const store = stores.find((item) => item.id === storeId);
  const StoreBadgeIcon = store?.icon;
  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId
  );
  const total = subtotal + DELIVERY_FEE;

  const resetAddressForm = () => {
    setNewLabel("");
    setNewAddress("");
    setNewCity("");
    setNewInstructions("");
    setShowAddressForm(false);
  };

  const handleSaveAddress = () => {
    if (!newLabel.trim() || !newAddress.trim() || !newCity.trim()) {
      Alert.alert(
        "Champs manquants",
        "Veuillez renseigner le libellé, l'adresse et la ville."
      );
      return;
    }

    const created: CustomerAddress = {
      id: `address-${Date.now()}`,
      label: newLabel.trim(),
      address: newAddress.trim(),
      city: newCity.trim(),
      instructions: newInstructions.trim() || undefined,
      isDefault: false,
    };

    setAddresses((current) => [...current, created]);
    setSelectedAddressId(created.id);
    resetAddressForm();
  };

  const handleConfirmOrder = () => {
    if (!selectedAddress) {
      Alert.alert(
        "Adresse manquante",
        "Veuillez sélectionner une adresse de livraison."
      );
      return;
    }

    if (!store || items.length === 0) {
      Alert.alert(
        "Panier indisponible",
        "Votre panier est vide ou le commerce n'est plus disponible."
      );
      return;
    }

    const order = placeOrder({
      storeId: store.id,
      storeName: store.name,
      items,
      address: selectedAddress,
      paymentMethod,
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total,
    });

    clearCart();
    setPlacedOrder(order);
  };

  const renderHeader = (title: string, showBack = true) => (
    <View style={styles.header}>
      {showBack ? (
        <Pressable
          onPress={() => router.back()}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel="Retour"
        >
          <ArrowLeft size={21} color={COLORS.text.primary} />
        </Pressable>
      ) : (
        <View style={styles.iconButtonPlaceholder} />
      )}

      <Text style={styles.headerTitle}>{title}</Text>

      <View style={styles.iconButtonPlaceholder} />
    </View>
  );

  /* ---------- Confirmation ---------- */
  if (placedOrder) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        {renderHeader("Confirmation", false)}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.confirmationContent}
        >
          <View style={styles.successIcon}>
            <Check size={38} color="#FFFFFF" />
          </View>

          <Text style={styles.successTitle}>Commande confirmée</Text>
          <Text style={styles.successDescription}>
            Votre commande {placedOrder.id} a bien été enregistrée.
          </Text>

          <View style={styles.confirmationCard}>
            <View style={styles.confirmationRow}>
              <Text style={styles.confirmationLabel}>Commerce</Text>
              <Text style={styles.confirmationValue}>
                {placedOrder.storeName}
              </Text>
            </View>

            <View style={styles.confirmationDivider} />

            <View style={styles.confirmationRow}>
              <Text style={styles.confirmationLabel}>Livraison</Text>
              <Text style={styles.confirmationValue}>
                {placedOrder.address.label} · {placedOrder.address.address},{" "}
                {placedOrder.address.city}
              </Text>
            </View>

            <View style={styles.confirmationDivider} />

            <View style={styles.confirmationRow}>
              <Text style={styles.confirmationLabel}>Paiement</Text>
              <Text style={styles.confirmationValue}>
                {PAYMENT_LABELS[placedOrder.paymentMethod]}
              </Text>
            </View>

            <View style={styles.confirmationDivider} />

            <View style={styles.confirmationRow}>
              <Text style={styles.confirmationLabel}>
                Total ({placedOrder.items.reduce(
                  (count, item) => count + item.quantity,
                  0
                )}{" "}
                article
                {placedOrder.items.reduce(
                  (count, item) => count + item.quantity,
                  0
                ) > 1
                  ? "s"
                  : ""}
                )
              </Text>
              <Text style={styles.confirmationTotal}>
                {placedOrder.total} DH
              </Text>
            </View>
          </View>

          <PressableScale
            onPress={() => router.replace("/client/orders")}
            style={styles.primaryButton}
            accessibilityRole="button"
            accessibilityLabel="Voir mes commandes"
          >
            <Text style={styles.primaryButtonText}>Voir mes commandes</Text>
          </PressableScale>

          <Pressable
            onPress={() => router.replace("/client")}
            style={styles.secondaryButton}
            accessibilityRole="button"
            accessibilityLabel="Retour à l'accueil"
          >
            <Text style={styles.secondaryButtonText}>Retour à l'accueil</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  /* ---------- Panier vide ---------- */
  if (items.length === 0) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        {renderHeader("Finaliser la commande")}

        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <ShoppingBag size={32} color={COLORS.brand.primary} />
          </View>
          <Text style={styles.emptyTitle}>Votre panier est vide</Text>
          <Text style={styles.emptyDescription}>
            Ajoutez des produits avant de passer au paiement.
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

  /* ---------- Checkout ---------- */
  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        {renderHeader("Finaliser la commande")}

        {/* Adresse de livraison */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <MapPin size={18} color={COLORS.brand.primary} />
              <Text style={styles.sectionTitle}>Adresse de livraison</Text>
            </View>

            <Pressable
              onPress={() => setShowAddressForm((current) => !current)}
              style={styles.addAddressButton}
              accessibilityRole="button"
              accessibilityLabel="Ajouter une adresse"
            >
              <Plus size={15} color={COLORS.brand.primary} />
              <Text style={styles.addAddressText}>Ajouter</Text>
            </Pressable>
          </View>

          {addresses.map((address) => {
            const selected = address.id === selectedAddressId;

            return (
              <PressableScale
                key={address.id}
                onPress={() => setSelectedAddressId(address.id)}
                style={[
                  styles.addressCard,
                  selected && styles.selectableSelected,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`Adresse ${address.label}`}
              >
                <View
                  style={[
                    styles.radio,
                    selected && styles.radioSelected,
                  ]}
                >
                  {selected ? <Check size={12} color="#FFFFFF" /> : null}
                </View>

                <View style={styles.addressInfo}>
                  <View style={styles.addressLabelRow}>
                    <Text style={styles.addressLabel}>{address.label}</Text>
                    {address.isDefault ? (
                      <View style={styles.defaultBadge}>
                        <Text style={styles.defaultBadgeText}>
                          Par défaut
                        </Text>
                      </View>
                    ) : null}
                  </View>

                  <Text style={styles.addressText}>
                    {address.address}, {address.city}
                  </Text>

                  {address.instructions ? (
                    <Text style={styles.addressInstructions}>
                      {address.instructions}
                    </Text>
                  ) : null}
                </View>
              </PressableScale>
            );
          })}

          {showAddressForm ? (
            <View style={styles.addressForm}>
              <Text style={styles.formTitle}>Nouvelle adresse</Text>

              <Text style={styles.inputLabel}>Libellé</Text>
              <TextInput
                value={newLabel}
                onChangeText={setNewLabel}
                placeholder="Maison, Travail..."
                placeholderTextColor={COLORS.text.secondary}
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Adresse</Text>
              <TextInput
                value={newAddress}
                onChangeText={setNewAddress}
                placeholder="Quartier, rue, numéro..."
                placeholderTextColor={COLORS.text.secondary}
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Ville</Text>
              <TextInput
                value={newCity}
                onChangeText={setNewCity}
                placeholder="Oujda"
                placeholderTextColor={COLORS.text.secondary}
                style={styles.input}
              />

              <Text style={styles.inputLabel}>
                Instructions (optionnel)
              </Text>
              <TextInput
                value={newInstructions}
                onChangeText={setNewInstructions}
                placeholder="Étage, repère..."
                placeholderTextColor={COLORS.text.secondary}
                style={styles.input}
              />

              <View style={styles.formActions}>
                <Pressable
                  onPress={resetAddressForm}
                  style={styles.formCancelButton}
                  accessibilityRole="button"
                  accessibilityLabel="Annuler l'ajout d'adresse"
                >
                  <Text style={styles.formCancelText}>Annuler</Text>
                </Pressable>

                <PressableScale
                  onPress={handleSaveAddress}
                  style={styles.formSaveButton}
                  accessibilityRole="button"
                  accessibilityLabel="Enregistrer l'adresse"
                >
                  <Text style={styles.formSaveText}>Enregistrer</Text>
                </PressableScale>
              </View>
            </View>
          ) : null}
        </View>

        {/* Mode de paiement */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mode de paiement</Text>

          {PAYMENT_OPTIONS.map((option) => {
            const Icon = option.icon;
            const selected = option.id === paymentMethod;

            return (
              <PressableScale
                key={option.id}
                onPress={() => setPaymentMethod(option.id)}
                style={[
                  styles.paymentCard,
                  selected && styles.selectableSelected,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={option.title}
              >
                <View style={styles.paymentIcon}>
                  <Icon size={19} color={COLORS.brand.primary} />
                </View>

                <View style={styles.paymentInfo}>
                  <Text style={styles.paymentTitle}>{option.title}</Text>
                  <Text style={styles.paymentDescription}>
                    {option.description}
                  </Text>
                </View>

                <View
                  style={[
                    styles.radio,
                    selected && styles.radioSelected,
                  ]}
                >
                  {selected ? <Check size={12} color="#FFFFFF" /> : null}
                </View>
              </PressableScale>
            );
          })}
        </View>

        {/* Récapitulatif */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Récapitulatif</Text>

          <View style={styles.summaryCard}>
            {store ? (
              <View style={styles.summaryStore}>
                <View
                  style={[
                    styles.summaryStoreIcon,
                    { backgroundColor: store.color },
                  ]}
                >
                  {StoreBadgeIcon ? (
                    <StoreBadgeIcon size={22} color={COLORS.brand.primary} />
                  ) : null}
                </View>
                <View style={styles.summaryStoreInfo}>
                  <Text style={styles.summaryStoreLabel}>
                    Commande chez
                  </Text>
                  <Text style={styles.summaryStoreName}>
                    {store.name}
                  </Text>
                </View>
              </View>
            ) : null}

            <View style={styles.summaryDivider} />

            <View style={styles.summaryItems}>
              {items.map(({ product, quantity }) => (
                <View key={product.id} style={styles.summaryItemRow}>
                  <Image
                    source={product.image}
                    style={styles.summaryItemImage}
                    resizeMode="cover"
                  />
                  <Text numberOfLines={1} style={styles.summaryItemName}>
                    {quantity} × {product.name}
                  </Text>
                  <Text style={styles.summaryItemPrice}>
                    {product.price * quantity} DH
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Sous-total ({itemCount} article{itemCount > 1 ? "s" : ""})
              </Text>
              <Text style={styles.summaryValue}>{subtotal} DH</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Frais de livraison</Text>
              <Text style={styles.summaryValue}>{DELIVERY_FEE} DH</Text>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryTotalLabel}>Total</Text>
              <Text style={styles.summaryTotalValue}>{total} DH</Text>
            </View>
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
          onPress={handleConfirmOrder}
          style={styles.confirmButton}
          accessibilityRole="button"
          accessibilityLabel="Confirmer la commande"
        >
          <Text style={styles.confirmButtonText}>Confirmer la commande</Text>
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
    gap: SPACING.xl,
  },
  section: {
    gap: SPACING.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 18,
    fontWeight: "800",
  },
  addAddressButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.primaryLight,
  },
  addAddressText: {
    color: COLORS.brand.primary,
    fontSize: 12,
    fontWeight: "800",
  },
  addressCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.md,
    padding: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  selectableSelected: {
    borderColor: COLORS.brand.primary,
    backgroundColor: COLORS.brand.primaryLight,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border.light,
    backgroundColor: COLORS.surface.light,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  radioSelected: {
    borderColor: COLORS.brand.primary,
    backgroundColor: COLORS.brand.primary,
  },
  addressInfo: {
    flex: 1,
    gap: 4,
  },
  addressLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  addressLabel: {
    color: COLORS.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  defaultBadge: {
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  defaultBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "800",
  },
  addressText: {
    color: COLORS.text.secondary,
    fontSize: 12,
    lineHeight: 18,
  },
  addressInstructions: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontStyle: "italic",
  },
  addressForm: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.xs,
  },
  formTitle: {
    color: COLORS.text.primary,
    fontSize: 15,
    fontWeight: "800",
    marginBottom: SPACING.xs,
  },
  inputLabel: {
    color: COLORS.text.secondary,
    fontSize: 11,
    fontWeight: "700",
    marginTop: SPACING.xs,
  },
  input: {
    minHeight: 44,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    backgroundColor: COLORS.background.light,
    color: COLORS.text.primary,
    fontSize: 13,
  },
  formActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  formCancelButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.background.light,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  formCancelText: {
    color: COLORS.text.secondary,
    fontSize: 13,
    fontWeight: "700",
  },
  formSaveButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.brand.primary,
  },
  formSaveText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  paymentCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    padding: SPACING.md,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
  },
  paymentIcon: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  paymentInfo: {
    flex: 1,
    gap: 3,
  },
  paymentTitle: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  paymentDescription: {
    color: COLORS.text.secondary,
    fontSize: 11,
    lineHeight: 16,
  },
  summaryCard: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.sm,
  },
  summaryStore: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  summaryStoreIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  summaryStoreInfo: {
    flex: 1,
    gap: 2,
  },
  summaryStoreLabel: {
    color: COLORS.text.secondary,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
  summaryStoreName: {
    color: COLORS.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.border.light,
  },
  summaryItems: {
    gap: SPACING.sm,
  },
  summaryItemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  summaryItemImage: {
    width: 28,
    height: 28,
    borderRadius: 8,
  },
  summaryItemName: {
    flex: 1,
    color: COLORS.text.secondary,
    fontSize: 12,
  },
  summaryItemPrice: {
    color: COLORS.text.primary,
    fontSize: 12,
    fontWeight: "700",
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
  confirmButton: {
    flex: 1,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.lg,
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  /* Confirmation */
  confirmationContent: {
    padding: SPACING.lg,
    paddingTop: SPACING["2xl"],
    alignItems: "center",
    gap: SPACING.md,
  },
  successIcon: {
    width: 82,
    height: 82,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.status.success,
    alignItems: "center",
    justifyContent: "center",
  },
  successTitle: {
    color: COLORS.text.primary,
    fontSize: 22,
    fontWeight: "900",
  },
  successDescription: {
    color: COLORS.text.secondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },
  confirmationCard: {
    width: "100%",
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    gap: SPACING.md,
    marginTop: SPACING.sm,
  },
  confirmationRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.md,
  },
  confirmationLabel: {
    color: COLORS.text.secondary,
    fontSize: 12,
    fontWeight: "600",
  },
  confirmationValue: {
    flex: 1,
    textAlign: "right",
    color: COLORS.text.primary,
    fontSize: 12,
    fontWeight: "800",
  },
  confirmationDivider: {
    height: 1,
    backgroundColor: COLORS.border.light,
  },
  confirmationTotal: {
    color: COLORS.brand.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  primaryButton: {
    width: "100%",
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.brand.primary,
    borderRadius: RADIUS.lg,
    marginTop: SPACING.sm,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.sm,
  },
  secondaryButtonText: {
    color: COLORS.brand.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  /* Empty */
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
