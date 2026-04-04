import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function ConductorDashboard({
  conductor,
  busEntries,
  onLocationUpdate,
  onLogout,
}: any) {
  const [tracking, setTracking] = useState(false);
  const [activeBus, setActiveBus] = useState<any>(null);
  const [location, setLocation] = useState<any>(null);
  const [elapsed, setElapsed] = useState(0);
  const [subscription, setSubscription] = useState<any>(null);
  const [permission, setPermission] = useState(false);

  useEffect(() => {
    askPermission();
  }, []);

  useEffect(() => {
    let timer: any;
    if (tracking) {
      timer = setInterval(() => setElapsed((v) => v + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [tracking]);

  const askPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setPermission(status === "granted");
  };

  const startTrip = async (bus: any) => {
    if (!permission) {
      Alert.alert("Permission Required", "Location permission dena hoga!");
      await askPermission();
      return;
    }

    setActiveBus(bus);

    const current = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    setLocation(current.coords);
    onLocationUpdate(current.coords);
    setTracking(true);
    setElapsed(0);

    const sub = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 3000,
        distanceInterval: 10,
      },
      (loc) => {
        setLocation(loc.coords);
        onLocationUpdate(loc.coords);
      },
    );
    setSubscription(sub);

    Alert.alert(
      "✅ Trip Started!",
      `${bus.from} → ${bus.to}\nStudents can now see your location!`,
    );
  };

  const stopTrip = () => {
    if (subscription) {
      subscription.remove();
      setSubscription(null);
    }
    setTracking(false);
    setActiveBus(null);
    setElapsed(0);
    setLocation(null);
    // ⭐ Trip end notify karo
    Alert.alert("Trip Ended", "Location sharing stopped!");
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0)
      return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>🚌 Conductor Dashboard</Text>
          <Text style={styles.subtitle}>
            {conductor.name} • Bus: {conductor.busNo}
          </Text>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Live Status Card */}
        {tracking && activeBus && (
          <View style={styles.liveCard}>
            {/* Pulsing indicator */}
            <View style={styles.liveTop}>
              <View style={styles.liveDot} />
              <Text style={styles.liveTitle}>● LIVE TRACKING ACTIVE</Text>
            </View>

            <Text style={styles.liveRoute}>
              🚌 {activeBus.from} → {activeBus.to}
            </Text>

            <Text style={styles.liveTimer}>
              ⏱️ Trip Duration: {formatTime(elapsed)}
            </Text>

            {location && (
              <View style={styles.gpsRow}>
                <View style={styles.gpsItem}>
                  <Text style={styles.gpsLabel}>Speed</Text>
                  <Text style={styles.gpsValue}>
                    {location.speed
                      ? `${(location.speed * 3.6).toFixed(0)} km/h`
                      : "0 km/h"}
                  </Text>
                </View>
                <View style={styles.gpsItem}>
                  <Text style={styles.gpsLabel}>Accuracy</Text>
                  <Text style={styles.gpsValue}>
                    {location.accuracy
                      ? `±${location.accuracy.toFixed(0)}m`
                      : "N/A"}
                  </Text>
                </View>
                <View style={styles.gpsItem}>
                  <Text style={styles.gpsLabel}>Status</Text>
                  <Text
                    style={[styles.gpsValue, { color: COLORS.accentLight }]}
                  >
                    Sending ✅
                  </Text>
                </View>
              </View>
            )}

            <Text style={styles.liveSubtext}>
              📡 Students can see your live location on map!
            </Text>

            {/* Stop Button */}
            <TouchableOpacity style={styles.stopBtn} onPress={stopTrip}>
              <Text style={styles.stopBtnText}>⏹️ End Trip</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Today's Assigned Buses */}
        <Text style={styles.sectionTitle}>
          🗓️ Today's Buses
          {busEntries.length === 0
            ? " (Waiting for Officer Entry...)"
            : ` (${busEntries.length})`}
        </Text>

        {busEntries.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={{ fontSize: 40 }}>⏳</Text>
            <Text style={styles.emptyTitle}>No buses assigned yet</Text>
            <Text style={styles.emptySub}>
              Officer abhi tak koi entry nahi kiya — wait karo
            </Text>
          </View>
        ) : (
          busEntries.map((bus: any) => (
            <View key={bus.id} style={styles.busCard}>
              {/* Route */}
              <View style={styles.busCardTop}>
                <View style={styles.busIconBox}>
                  <Text style={{ fontSize: 26 }}>🚌</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.busRoute}>
                    {bus.from} → {bus.to}
                  </Text>
                  <View style={styles.busTimings}>
                    <Text style={styles.busTime}>🚀 {bus.departure}</Text>
                    <Text style={styles.busTime}>⏰ {bus.arrival}</Text>
                  </View>
                  {bus.km > 0 && (
                    <Text style={styles.busKm}>
                      📏 {bus.km} km • 🕐 {bus.travelTime}
                    </Text>
                  )}
                </View>
                {/* Status Badge */}
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor:
                        bus.status === "On Time"
                          ? "#DEF7EC"
                          : bus.status === "Delayed"
                            ? "#FEF3C7"
                            : "#FEE2E2",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color:
                          bus.status === "On Time"
                            ? COLORS.primary
                            : bus.status === "Delayed"
                              ? "#92400E"
                              : COLORS.danger,
                      },
                    ]}
                  >
                    {bus.status}
                  </Text>
                </View>
              </View>

              {/* Start Trip Button */}
              {!tracking ? (
                <TouchableOpacity
                  style={styles.startBtn}
                  onPress={() => startTrip(bus)}
                >
                  <Text style={styles.startBtnText}>
                    📡 Start Trip — Share Location
                  </Text>
                </TouchableOpacity>
              ) : activeBus?.id === bus.id ? (
                <View style={styles.activeTag}>
                  <View style={styles.activeDot} />
                  <Text style={styles.activeText}>This trip is LIVE!</Text>
                </View>
              ) : (
                <View style={styles.disabledTag}>
                  <Text style={styles.disabledText}>
                    ⏸️ Another trip is active
                  </Text>
                </View>
              )}
            </View>
          ))
        )}

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>ℹ️ How It Works</Text>
          {[
            "📡 Tap 'Start Trip' — GPS turns on automatically",
            "🎓 Students see your bus moving live on map",
            "🔄 Location updates every 3 seconds",
            "⏹️ Tap 'End Trip' when bus reaches destination",
          ].map((item, i) => (
            <Text key={i} style={styles.infoItem}>
              {item}
            </Text>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: "#E65100",
    padding: 20,
    paddingTop: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { color: "#fff", fontSize: 17, fontWeight: "800" },
  subtitle: { color: "rgba(255,255,255,0.8)", fontSize: 11, marginTop: 2 },
  logoutBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  scroll: { flex: 1, padding: 14 },
  liveCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
  },
  liveTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 99,
    backgroundColor: "#76FF03",
  },
  liveTitle: { color: "#fff", fontWeight: "800", fontSize: 13 },
  liveRoute: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 6,
  },
  liveTimer: { color: "rgba(255,255,255,0.8)", fontSize: 12, marginBottom: 10 },
  gpsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.15)",
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    justifyContent: "space-around",
  },
  gpsItem: { alignItems: "center" },
  gpsLabel: { color: "rgba(255,255,255,0.6)", fontSize: 9 },
  gpsValue: { color: "#fff", fontWeight: "800", fontSize: 13, marginTop: 2 },
  liveSubtext: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    marginBottom: 12,
  },
  stopBtn: {
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  stopBtnText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  sectionTitle: {
    fontWeight: "800",
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 10,
  },
  emptyBox: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    elevation: 2,
  },
  emptyTitle: {
    fontWeight: "800",
    fontSize: 15,
    color: COLORS.text,
    marginTop: 10,
  },
  emptySub: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 6,
    textAlign: "center",
  },
  busCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 3,
    overflow: "hidden",
  },
  busCardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
  },
  busIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#FFF3E0",
    alignItems: "center",
    justifyContent: "center",
  },
  busRoute: { fontWeight: "800", fontSize: 15, color: COLORS.text },
  busTimings: { flexDirection: "row", gap: 12, marginTop: 4 },
  busTime: { fontSize: 11, color: COLORS.textMuted },
  busKm: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
  statusBadge: { borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 10, fontWeight: "700" },
  startBtn: {
    backgroundColor: "#E65100",
    margin: 12,
    marginTop: 0,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  startBtnText: { color: "#fff", fontWeight: "800", fontSize: 13 },
  activeTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    margin: 12,
    marginTop: 0,
    backgroundColor: "#DEF7EC",
    borderRadius: 10,
    padding: 10,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 99,
    backgroundColor: COLORS.primary,
  },
  activeText: { color: COLORS.primary, fontWeight: "700", fontSize: 12 },
  disabledTag: {
    margin: 12,
    marginTop: 0,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  disabledText: { color: COLORS.textMuted, fontSize: 12 },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    elevation: 2,
    marginTop: 4,
  },
  infoTitle: {
    fontWeight: "800",
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 10,
  },
  infoItem: { fontSize: 11, color: COLORS.textMuted, marginBottom: 6 },
});
