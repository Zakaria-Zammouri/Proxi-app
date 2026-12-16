
import "@/global.css";

import { Platform, StyleSheet, View } from "react-native";
import { NAV_THEME, COLORS } from "@/lib/theme";
import { ThemeProvider } from "expo-router/react-navigation";
import { PortalHost } from "@rn-primitives/portal";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";

export { ErrorBoundary } from "expo-router";

const isWeb = Platform.OS === "web";

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <ThemeProvider value={NAV_THEME[colorScheme ?? "light"]}>
      <StatusBar style="dark" />

      <View style={[styles.root, isWeb && styles.rootWeb]}>
        <View style={[styles.frame, isWeb && styles.frameWeb]}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </View>

      <PortalHost />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  rootWeb: {
    backgroundColor: "#E5EAE6",
    alignItems: "center",
  },
  frame: {
    flex: 1,
  },
  frameWeb: {
    width: "100%",
    maxWidth: 480,
    backgroundColor: COLORS.background.light,
    overflow: "hidden",
  },
});
