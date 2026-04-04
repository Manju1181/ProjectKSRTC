import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constants/colors";
import { nearbyStops } from "../constants/data";

const schedule = [
  "06:20",
  "07:45",
  "09:10",
  "11:30",
  "13:00",
  "15:20",
  "17:45",
  "19:00",
];

export default function StopsScreen() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚏 Nearby Bus Stops</Text>
        <Text style={styles.subtitle}>Sorted by distance from you</Text>
        <View style={styles.searchBar}>
          <Text>🔍</Text>
          <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>
            Search nearby stops...
          </Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {nearbyStops.map((stop) => (
          <TouchableOpacity
            key={stop.id}
            onPress={() => setSelected(selected === stop.id ? null : stop.id)}
            style={[
              styles.card,
              {
                borderColor:
                  selected === stop.id ? COLORS.primary : "transparent",
              },
            ]}
          >
            <View style={styles.cardRow}>
              <View
                style={[
                  styles.stopIcon,
                  {
                    backgroundColor:
                      selected === stop.id ? COLORS.primary : COLORS.surface,
                  },
                ]}
              >
                <Text style={{ fontSize: 22 }}>🚏</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stopName}>{stop.name}</Text>
                <Text style={styles.stopDist}>📍 {stop.distance} away</Text>
                <View style={styles.busTags}>
                  {stop.buses.map((b) => (
                    <View key={b} style={styles.busTag}>
                      <Text style={styles.busTagText}>{b}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={styles.nextBus}>{stop.nextBus}</Text>
                <Text style={styles.nextBusLabel}>next bus</Text>
              </View>
            </View>

            {/* Expanded Schedule */}
            {selected === stop.id && (
              <View style={styles.scheduleSection}>
                <Text style={styles.scheduleTitle}>🕐 Today's Schedule</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {schedule.map((t) => (
                    <View key={t} style={styles.timeCard}>
                      <Text style={styles.timeText}>{t}</Text>
                      <Text style={styles.timeBus}>21A</Text>
                    </View>
                  ))}
                </ScrollView>
                <View style={styles.actionRow}>
                  <TouchableOpacity style={styles.saveBtn}>
                    <Text style={styles.saveBtnText}>⭐ Save Stop</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.alertBtn}>
                    <Text style={styles.alertBtnText}>🔔 Set Alert</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Offline Notice */}
        <View style={styles.offlineCard}>
          <Text style={{ fontSize: 22 }}>📶</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.offlineTitle}>Offline Schedule Available</Text>
            <Text style={styles.offlineSub}>Last synced: 2 hours ago</Text>
          </View>
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primaryDark, padding: 20, paddingTop: 50 },
  title: { color: "#fff", fontSize: 18, fontWeight: "800" },
  subtitle: { color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 2 },
  searchBar: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12,
    padding: 10,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginTop: 12,
  },
  scroll: { flex: 1, padding: 14 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    marginBottom: 10,
    borderWidth: 2,
    elevation: 2,
    overflow: "hidden",
  },
  cardRow: {
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  stopIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  stopName: { fontWeight: "700", fontSize: 13, color: COLORS.text },
  stopDist: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  busTags: { flexDirection: "row", gap: 4, marginTop: 6 },
  busTag: {
    backgroundColor: COLORS.surface,
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  busTagText: { fontSize: 10, fontWeight: "700", color: COLORS.primary },
  nextBus: { fontWeight: "800", color: COLORS.primary, fontSize: 17 },
  nextBusLabel: { fontSize: 9, color: COLORS.textMuted },
  scheduleSection: { backgroundColor: COLORS.surface, padding: 14 },
  scheduleTitle: {
    fontWeight: "700",
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 10,
  },
  timeCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 8,
    alignItems: "center",
    marginRight: 8,
    elevation: 1,
  },
  timeText: { fontSize: 12, fontWeight: "700", color: COLORS.primary },
  timeBus: { fontSize: 9, color: COLORS.textMuted },
  actionRow: { flexDirection: "row", gap: 8, marginTop: 10 },
  saveBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
  },
  saveBtnText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  alertBtn: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  alertBtnText: { color: COLORS.primary, fontWeight: "700", fontSize: 12 },
  offlineCard: {
    backgroundColor: "#FEF9C3",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginTop: 4,
  },
  offlineTitle: { fontWeight: "700", fontSize: 12, color: "#92400E" },
  offlineSub: { fontSize: 10, color: "#A16207" },
});
