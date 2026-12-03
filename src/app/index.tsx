import { Link, Stack } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { EVENTS } from "../events";

export default function EventsListScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Campus Events" }} />
      <FlatList
        data={EVENTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <Link
            href={{ pathname: "/events/[id]", params: { id: item.id } }}
            asChild
          >
            <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>
                {item.date} · {item.place}
              </Text>
            </Pressable>
          </Link>
        )}
        ListFooterComponent={
          <Link href="/about" asChild>
            <Pressable style={({ pressed }) => [styles.aboutButton, pressed && styles.cardPressed]}>
              <Text style={styles.aboutButtonText}>About &amp; Updates</Text>
            </Pressable>
          </Link>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  list: {
    padding: 16,
  },
  separator: {
    height: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 6,
  },
  cardPressed: {
    opacity: 0.75,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  meta: {
    fontSize: 14,
    color: "#4B5563",
  },
  aboutButton: {
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
  },
  aboutButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2563EB",
  },
});
