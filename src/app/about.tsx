import * as Updates from "expo-updates";
import { Stack } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  const { isUpdateAvailable, isUpdatePending } = Updates.useUpdates();

  const handleRestart = async () => {
    await Updates.reloadAsync();
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "About" }} />

      <View style={styles.card}>
        <Text style={styles.heading}>Expo Updates Status</Text>
        <Text style={styles.row}>
          Updates enabled: {Updates.isEnabled ? "Yes" : "No"}
        </Text>
        <Text style={styles.row}>
          Channel: {Updates.channel ?? "none"}
        </Text>
        <Text style={styles.row}>
          Runtime version: {Updates.runtimeVersion ?? "none"}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Running Bundle</Text>
        {Updates.isEmbeddedLaunch ? (
          <Text style={styles.row}>Running the code embedded in the build</Text>
        ) : (
          <>
            <Text style={styles.row}>
              Update ID: {Updates.updateId ?? "unknown"}
            </Text>
            <Text style={styles.row}>
              Created at:{" "}
              {Updates.createdAt ? Updates.createdAt.toISOString() : "unknown"}
            </Text>
          </>
        )}
      </View>

      {(isUpdateAvailable || isUpdatePending) && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>A new version is available</Text>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={handleRestart}
          >
            <Text style={styles.buttonText}>Restart</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F9FAFB",
    gap: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 8,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  row: {
    fontSize: 15,
    color: "#374151",
  },
  banner: {
    backgroundColor: "#EFF6FF",
    borderColor: "#3B82F6",
    borderWidth: 1,
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  bannerText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E40AF",
  },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
