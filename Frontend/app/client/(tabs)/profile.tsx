
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import {
  UserRound,
  MapPin,
  CreditCard,
  Bell,
  ShieldCheck,
  CircleHelp,
  ChevronRight,
  LogOut,
  Settings,
} from "@/components/proxi/icons";
import { COLORS, RADIUS, SPACING } from "@/lib/theme";
import { PressableScale } from "@/components/proxi";
import { ClientScreen } from "@/features/clients/components/ClientUI";

const menuItems = [
  {
    title: "Informations personnelles",
    subtitle: "Nom, téléphone et e-mail",
    icon: UserRound,
  },
  {
    title: "Mes adresses",
    subtitle: "Gérez vos adresses de livraison",
    icon: MapPin,
  },
  {
    title: "Moyens de paiement",
    subtitle: "Vos préférences de paiement",
    icon: CreditCard,
  },
  {
    title: "Notifications",
    subtitle: "Gérez vos alertes",
    icon: Bell,
  },
  {
    title: "Confidentialité et sécurité",
    subtitle: "Protégez votre compte",
    icon: ShieldCheck,
  },
  {
    title: "Paramètres",
    subtitle: "Préférences de l'application",
    icon: Settings,
  },
  {
    title: "Centre d'aide",
    subtitle: "Besoin d'assistance ?",
    icon: CircleHelp,
  },
];

export default function ProfileScreen() {
  return (
    <ClientScreen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <Text style={styles.title}>Mon profil</Text>
          <Text style={styles.subtitle}>
            Gérez votre compte Proxi.
          </Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>Utilisateur Proxi</Text>
            <Text style={styles.email}>client@example.com</Text>
            <View style={styles.clientBadge}>
              <Text style={styles.clientBadgeText}>Compte Client</Text>
            </View>
          </View>

          <ChevronRight size={20} color={COLORS.text.secondary} />
        </View>

        <Text style={styles.sectionTitle}>Mon compte</Text>

        <View style={styles.menuCard}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <PressableScale
                key={item.title}
                style={[
                  styles.menuItem,
                  index !== menuItems.length - 1 &&
                    styles.menuItemBorder,
                ]}
              >
                <View style={styles.menuIcon}>
                  <Icon size={19} color={COLORS.brand.primary} />
                </View>

                <View style={styles.menuInfo}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>
                    {item.subtitle}
                  </Text>
                </View>

                <ChevronRight
                  size={18}
                  color={COLORS.text.secondary}
                />
              </PressableScale>
            );
          })}
        </View>

        <Pressable style={styles.logoutButton}>
          <LogOut size={18} color={COLORS.status.error} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </Pressable>

        <Text style={styles.version}>PROXI · Version 1.0.0</Text>
      </ScrollView>
    </ClientScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING["3xl"],
    gap: SPACING.lg,
  },
  heading: {
    gap: 5,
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
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.surface.light,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    borderRadius: RADIUS.lg,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.brand.primary,
  },
  avatarText: {
    color: COLORS.surface.light,
    fontSize: 25,
    fontWeight: "900",
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: COLORS.text.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  email: {
    color: COLORS.text.secondary,
    fontSize: 12,
  },
  clientBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.brand.primaryLight,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    marginTop: 2,
  },
  clientBadgeText: {
    color: COLORS.brand.primary,
    fontSize: 10,
    fontWeight: "800",
  },
  sectionTitle: {
    color: COLORS.text.primary,
    fontSize: 17,
    fontWeight: "800",
    marginTop: SPACING.sm,
  },
  menuCard: {
    backgroundColor: COLORS.surface.light,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border.light,
    paddingHorizontal: SPACING.md,
  },
  menuItem: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  menuItemPressed: {
    opacity: 0.65,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.light,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.brand.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  menuInfo: {
    flex: 1,
    gap: 4,
  },
  menuTitle: {
    color: COLORS.text.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  menuSubtitle: {
    color: COLORS.text.secondary,
    fontSize: 11,
  },
  logoutButton: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: "#FCEAEA",
    borderRadius: RADIUS.lg,
    marginTop: SPACING.sm,
  },
  logoutText: {
    color: COLORS.status.error,
    fontSize: 14,
    fontWeight: "800",
  },
  version: {
    color: COLORS.text.secondary,
    fontSize: 10,
    textAlign: "center",
    marginTop: SPACING.sm,
  },
});
