import * as Linking from "expo-linking";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, Share, StyleSheet, Text, View } from "react-native";
import { findEvent } from "../../events";

export default function EventDetailScreen() {
  const { id, register } = useLocalSearchParams<{
    id?: string;
    register?: string | string[];
  }>();
  const [registered, setRegistered] = useState(false);

  const event = findEvent(id);

  if (!event) {
    return (
      <View style={styles.notFoundContainer}>
        <Stack.Screen options={{ title: "Event not found" }} />
        <Text style={styles.notFoundTitle}>Event not found</Text>
        <Text style={styles.notFoundText}>
          This event does not exist or is no longer available.
        </Text>
        <Link href="/" style={styles.backLink}>
          See all events
        </Link>
      </View>
    );
  }

  const showRegistrationNotice = register === "1" && !registered;

  const handleShare = async () => {
    const url = Linking.createURL(`/events/${event.id}`);
    await Share.share({
      message: `${event.title} — ${event.date}\n${url}`,
    });
  };

  const handleOpenInMaps = async () => {
    const query = encodeURIComponent(`${event.place}, DAUST`);
    await Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: event.title }} />
      <View style={styles.card}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.detail}>Date: {event.date}</Text>
        <Text style={styles.detail}>Place: {event.place}</Text>
      </View>

      {showRegistrationNotice && (
        <View style={styles.noticeBox}>
          <Text style={styles.noticeText}>
            Confirm your registration with the button below.
          </Text>
        </View>
      )}

      {registered ? (
        <View style={styles.registeredBox}>
          <Text style={styles.registeredText}>You are registered.</Text>
        </View>
      ) : (
        <Pressable
          style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
          onPress={() => setRegistered(true)}
        >
          <Text style={styles.primaryButtonText}>Register</Text>
        </Pressable>
      )}

      <Pressable
        style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
        onPress={handleShare}
      >
        <Text style={styles.secondaryButtonText}>Share</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
        onPress={handleOpenInMaps}
      >
        <Text style={styles.secondaryButtonText}>Open in Maps</Text>
      </Pressable>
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
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  detail: {
    fontSize: 16,
    color: "#374151",
  },
  noticeBox: {
    backgroundColor: "#FEF3C7",
    borderColor: "#F59E0B",
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
  },
  noticeText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#92400E",
  },
  registeredBox: {
    backgroundColor: "#D1FAE5",
    borderColor: "#10B981",
    borderWidth: 1,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  registeredText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#065F46",
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D1D5DB",
    borderWidth: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonPressed: {
    opacity: 0.75,
  },
  notFoundContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
    gap: 12,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  notFoundText: {
    fontSize: 15,
    color: "#4B5563",
    textAlign: "center",
  },
  backLink: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#2563EB",
  },
});
