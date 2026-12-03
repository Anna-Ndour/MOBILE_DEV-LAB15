import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Page not found" }} />
      <Text style={styles.title}>Page not found</Text>
      <Text style={styles.message}>
        The link you opened does not match any screen in Campus Events.
      </Text>
      <Link href="/" style={styles.link}>
        See all events
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  message: {
    fontSize: 15,
    color: "#4B5563",
    textAlign: "center",
  },
  link: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#2563EB",
  },
});
