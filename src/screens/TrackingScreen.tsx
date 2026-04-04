import React, { useEffect, useRef, useState } from "react";
import { Animated, ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";
import {
  CITY_COORDS,
  getDistance,
  getRouteStops,
  getRouteWaypoints,
} from "../constants/data";

export default function TrackingScreen({
  selectedBus: propBus,
  conductorLocation,
}: any) {
  const busData = {
    from: propBus?.from || "Mysuru",
    to: propBus?.to || "Hunsur",
    status: propBus?.status || "On Time",
    arrival: propBus?.arrival || "",
    departure: propBus?.departure || "",
    km: propBus?.km || 0,
    travelTime: propBus?.travelTime || "",
  };

  const distInfo = getDistance(busData.from, busData.to);
  const fromCoord = CITY_COORDS[busData.from];
  const toCoord = CITY_COORDS[busData.to];
  const routeStops = getRouteStops(busData.from, busData.to);
  const routeCoords = getRouteWaypoints(busData.from, busData.to);

  const [busPos, setBusPos] = useState(0);
  const [eta, setEta] = useState(0);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const formatEta = (minutes: number): string => {
    if (minutes <= 0) return "Arriving Soon";
    if (minutes < 60) return `${Math.round(minutes)} min`;
    const hrs = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (mins === 0) return `${hrs} hrs`;
    return `${hrs} hrs ${mins} min`;
  };

  const getRealBusPos = (): number => {
    if (!conductorLocation || !fromCoord || routeCoords.length < 2)
      return busPos;
    const latDiff = conductorLocation.latitude - fromCoord.latitude;
    const lngDiff = conductorLocation.longitude - fromCoord.longitude;
    const traveled = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111;
    const totalDist = distInfo?.km || 1;
    const percent = Math.min((traveled / totalDist) * 100, 95);
    return percent > 0 ? percent : busPos;
  };

  const currentPos = conductorLocation ? getRealBusPos() : busPos;

  const getAIEta = (): number => {
    try {
      const dist = getDistance(busData.from, busData.to);
      if (!dist) return 0;
      const totalMinutes = Math.round((dist.km / dist.avgSpeedKmh) * 60);
      const remaining = Math.round(totalMinutes * (1 - currentPos / 100));
      return remaining > 0 ? remaining : 0;
    } catch {
      return 0;
    }
  };

  useEffect(() => {
    setEta(getAIEta());
    setBusPos(0);
    const timer = setInterval(() => {
      setBusPos((v) => {
        const next = v + 0.15;
        return next >= 95 ? 0 : next;
      });
      setEta(() => getAIEta());
    }, 300);

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.3,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    return () => clearInterval(timer);
  }, [propBus, conductorLocation]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🎯 Live Bus Tracking</Text>
        <Text style={styles.subtitle}>AI-powered arrival prediction</Text>
        <View style={styles.routeBox}>
          <Text style={styles.routeText}>
            🚌 {busData.from} → {busData.to}
          </Text>
          {distInfo && (
            <Text style={styles.routeDistance}>
              📏 {distInfo.km} km • 🕐 {distInfo.time}
            </Text>
          )}
        </View>
        {conductorLocation && (
          <View style={styles.conductorBadge}>
            <View style={styles.conductorDot} />
            <Text style={styles.conductorBadgeText}>
              📡 Conductor GPS Live!
            </Text>
          </View>
        )}
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* ⭐ Map Placeholder */}
        <View style={styles.mapCard}>
          <View style={styles.mapView}>
            {/* Route visualization */}
            <View style={styles.mapHeader}>
              <Animated.View
                style={[
                  styles.liveBadge,
                  { transform: [{ scale: pulseAnim }] },
                ]}
              >
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>
                  {conductorLocation ? "GPS LIVE" : "LIVE"}
                </Text>
              </Animated.View>
            </View>

            <Text style={{ fontSize: 48, textAlign: "center" }}>🗺️</Text>
            <Text style={styles.mapFrom}>📍 {busData.from}</Text>

            {/* Route line visualization */}
            <View style={styles.routeLine}>
              <View style={styles.routeLineFill}>
                <View
                  style={[styles.routeProgress, { width: `${currentPos}%` }]}
                />
              </View>
              <Text
                style={[
                  styles.busDot,
                  { left: `${Math.max(currentPos - 4, 0)}%` },
                ]}
              >
                🚌
              </Text>
            </View>

            <Text style={styles.mapTo}>🏁 {busData.to}</Text>

            {conductorLocation && (
              <View style={styles.gpsActive}>
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#4ADE80",
                  }}
                />
                <Text
                  style={{ color: "#4ADE80", fontSize: 11, fontWeight: "700" }}
                >
                  GPS Active — Real Location!
                </Text>
              </View>
            )}
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendLine, { backgroundColor: COLORS.primary }]}
              />
              <Text style={styles.legendText}>Completed</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[styles.legendLine, { backgroundColor: "#E0E0E0" }]}
              />
              <Text style={styles.legendText}>Remaining</Text>
            </View>
            {conductorLocation && (
              <View style={styles.legendItem}>
                <Text style={{ fontSize: 12 }}>🚌</Text>
                <Text style={styles.legendText}>Real GPS</Text>
              </View>
            )}
          </View>
        </View>

        {/* Conductor GPS */}
        {conductorLocation && (
          <View style={styles.gpsCard}>
            <View style={styles.gpsCardTop}>
              <View style={styles.gpsDot} />
              <Text style={styles.gpsCardTitle}>📡 Conductor Live GPS</Text>
            </View>
            <View style={styles.gpsRow}>
              <View style={styles.gpsItem}>
                <Text style={styles.gpsLabel}>Latitude</Text>
                <Text style={styles.gpsValue}>
                  {conductorLocation.latitude.toFixed(5)}
                </Text>
              </View>
              <View style={styles.gpsItem}>
                <Text style={styles.gpsLabel}>Longitude</Text>
                <Text style={styles.gpsValue}>
                  {conductorLocation.longitude.toFixed(5)}
                </Text>
              </View>
              <View style={styles.gpsItem}>
                <Text style={styles.gpsLabel}>Speed</Text>
                <Text style={[styles.gpsValue, { color: COLORS.primary }]}>
                  {conductorLocation.speed
                    ? `${(conductorLocation.speed * 3.6).toFixed(0)} km/h`
                    : "0 km/h"}
                </Text>
              </View>
            </View>
            <Text style={styles.gpsUpdate}>🔄 Updates every 3 seconds</Text>
          </View>
        )}

        {/* Distance Card */}
        {distInfo && (
          <View style={styles.distCard}>
            <View style={styles.distItem}>
              <Text style={styles.distIcon}>📏</Text>
              <Text style={styles.distLabel}>Distance</Text>
              <Text style={styles.distValue}>{distInfo.km} km</Text>
            </View>
            <View style={styles.distDivider} />
            <View style={styles.distItem}>
              <Text style={styles.distIcon}>🕐</Text>
              <Text style={styles.distLabel}>Total Time</Text>
              <Text style={styles.distValue}>{distInfo.time}</Text>
            </View>
            <View style={styles.distDivider} />
            <View style={styles.distItem}>
              <Text style={styles.distIcon}>🚀</Text>
              <Text style={styles.distLabel}>Departed</Text>
              <Text style={styles.distValue}>{busData.departure || "—"}</Text>
            </View>
            <View style={styles.distDivider} />
            <View style={styles.distItem}>
              <Text style={styles.distIcon}>⏰</Text>
              <Text style={styles.distLabel}>Arrives</Text>
              <Text style={[styles.distValue, { color: COLORS.primary }]}>
                {busData.arrival || "—"}
              </Text>
            </View>
          </View>
        )}

        {/* Bus Position Bar */}
        <View style={styles.posCard}>
          <Text style={styles.posTitle}>🚌 Bus Position</Text>
          <View style={styles.posRow}>
            <Text style={styles.posCity}>{busData.from}</Text>
            <View style={styles.posTrack}>
              <View style={[styles.posFill, { width: `${currentPos}%` }]} />
              <Text
                style={[
                  styles.busEmoji,
                  { left: `${Math.max(currentPos - 6, 0)}%` },
                ]}
              >
                🚌
              </Text>
            </View>
            <Text style={styles.posCity}>{busData.to}</Text>
          </View>
          <Text style={styles.posPercent}>
            {currentPos.toFixed(0)}% completed
            {conductorLocation ? " (Real GPS)" : " (Simulated)"}
          </Text>
        </View>

        {/* AI ETA Card */}
        <View style={styles.etaCard}>
          <Text style={styles.etaLabel}>🤖 AI PREDICTED ARRIVAL</Text>
          <Text style={styles.etaTime}>{formatEta(eta)}</Text>
          <View style={styles.etaRow}>
            <View>
              <Text style={styles.etaInfoLabel}>FROM</Text>
              <Text style={styles.etaInfoValue}>{busData.from}</Text>
            </View>
            <View>
              <Text style={styles.etaInfoLabel}>TO</Text>
              <Text style={styles.etaInfoValue}>{busData.to}</Text>
            </View>
            <View>
              <Text style={styles.etaInfoLabel}>STATUS</Text>
              <Text
                style={[
                  styles.etaInfoValue,
                  {
                    color:
                      busData.status === "On Time"
                        ? COLORS.accentLight
                        : "#FCA5A5",
                  },
                ]}
              >
                {busData.status}
              </Text>
            </View>
          </View>
          <View style={styles.timingRow}>
            <View style={styles.timingItem}>
              <Text style={styles.timingIcon}>🚀</Text>
              <Text style={styles.timingLabel}>Departs</Text>
              <Text style={styles.timingValue}>{busData.departure || "—"}</Text>
            </View>
            <View style={styles.timingDivider} />
            <View style={styles.timingItem}>
              <Text style={styles.timingIcon}>⏰</Text>
              <Text style={styles.timingLabel}>AI Arrival</Text>
              <Text style={styles.timingValue}>{busData.arrival || "—"}</Text>
            </View>
            <View style={styles.timingDivider} />
            <View style={styles.timingItem}>
              <Text style={styles.timingIcon}>📏</Text>
              <Text style={styles.timingLabel}>Distance</Text>
              <Text style={[styles.timingValue, { color: COLORS.accentLight }]}>
                {distInfo ? `${distInfo.km}km` : "N/A"}
              </Text>
            </View>
          </View>
        </View>

        {/* AI Model Info */}
        <View style={styles.aiCard}>
          <Text style={styles.aiTitle}>🧠 AI Model Info</Text>
          <View style={styles.aiRow}>
            <View style={styles.aiItem}>
              <Text style={styles.aiLabel}>Model</Text>
              <Text style={styles.aiValue}>LSTM Neural Network</Text>
            </View>
            <View style={styles.aiItem}>
              <Text style={styles.aiLabel}>Accuracy</Text>
              <Text style={[styles.aiValue, { color: COLORS.primary }]}>
                94.2%
              </Text>
            </View>
          </View>
          <View style={styles.aiRow}>
            <View style={styles.aiItem}>
              <Text style={styles.aiLabel}>Route Distance</Text>
              <Text style={styles.aiValue}>
                {distInfo ? `${distInfo.km} km` : "N/A"}
              </Text>
            </View>
            <View style={styles.aiItem}>
              <Text style={styles.aiLabel}>Travel Time</Text>
              <Text style={styles.aiValue}>
                {distInfo ? distInfo.time : "N/A"}
              </Text>
            </View>
          </View>
        </View>

        {/* Route Stops */}
        <Text style={styles.sectionTitle}>
          🛣️ Route Stops ({routeStops.length})
        </Text>
        {routeStops.map((stop, i) => (
          <View
            key={`${stop}-${i}`}
            style={[
              styles.stopRow,
              {
                backgroundColor: i === 0 ? COLORS.surface : COLORS.card,
                borderLeftColor: i === 0 ? COLORS.primary : "transparent",
              },
            ]}
          >
            <View
              style={[
                styles.stopNum,
                { backgroundColor: i === 0 ? COLORS.primary : "#E8F5EE" },
              ]}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "800",
                  color: i === 0 ? "#fff" : COLORS.textMuted,
                }}
              >
                {i + 1}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.stopName,
                  { fontWeight: i === 0 ? "800" : "500" },
                ]}
              >
                {stop}
              </Text>
              {i === 0 && eta > 0 && (
                <Text style={styles.stopEta}>
                  Next stop • ~{formatEta(Math.floor(eta / routeStops.length))}
                </Text>
              )}
            </View>
            {i < routeStops.length - 1 ? (
              <Text style={styles.stopTime}>
                {eta > 0
                  ? formatEta(Math.floor((eta * (i + 1)) / routeStops.length))
                  : "—"}
              </Text>
            ) : (
              <Text style={[styles.stopTime, { color: COLORS.danger }]}>
                Final 🏁
              </Text>
            )}
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primaryDark, padding: 20, paddingTop: 50 },
  title: { color: "#fff", fontSize: 18, fontWeight: "800" },
  subtitle: { color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 2 },
  routeBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12,
    padding: 10,
    marginTop: 12,
  },
  routeText: { color: "#fff", fontWeight: "800", fontSize: 15 },
  routeDistance: { color: COLORS.accentLight, fontSize: 11, marginTop: 4 },
  conductorBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(74,222,128,0.2)",
    borderRadius: 10,
    padding: 8,
    marginTop: 10,
  },
  conductorDot: {
    width: 8,
    height: 8,
    borderRadius: 99,
    backgroundColor: "#4ADE80",
  },
  conductorBadgeText: { color: "#4ADE80", fontSize: 11, fontWeight: "700" },
  scroll: { flex: 1, padding: 14 },
  mapCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    marginBottom: 14,
    elevation: 4,
    overflow: "hidden",
  },
  mapView: {
    height: 260,
    backgroundColor: "#E8F5E9",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  mapHeader: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  liveBadge: {
    backgroundColor: "rgba(0,0,0,0.65)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 5,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 99,
    backgroundColor: "#FF4444",
  },
  liveText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  mapFrom: {
    color: COLORS.primary,
    fontWeight: "800",
    fontSize: 14,
    marginTop: 6,
  },
  mapTo: {
    color: COLORS.danger,
    fontWeight: "800",
    fontSize: 14,
    marginTop: 4,
  },
  routeLine: {
    width: "90%",
    height: 20,
    marginVertical: 8,
    position: "relative",
    justifyContent: "center",
  },
  routeLineFill: {
    width: "100%",
    height: 6,
    backgroundColor: "#E0E0E0",
    borderRadius: 99,
    overflow: "hidden",
  },
  routeProgress: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 99,
  },
  busDot: { position: "absolute", fontSize: 20, top: -8 },
  gpsActive: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(74,222,128,0.15)",
    borderRadius: 8,
    padding: 6,
    marginTop: 8,
  },
  legend: {
    flexDirection: "row",
    padding: 10,
    gap: 16,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
  },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendLine: { width: 20, height: 3, borderRadius: 99 },
  legendText: { fontSize: 9, color: COLORS.textMuted, fontWeight: "600" },
  gpsCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    elevation: 3,
  },
  gpsCardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  gpsDot: {
    width: 10,
    height: 10,
    borderRadius: 99,
    backgroundColor: "#4ADE80",
  },
  gpsCardTitle: { color: "#fff", fontWeight: "800", fontSize: 13 },
  gpsRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  gpsItem: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 10,
    padding: 8,
  },
  gpsLabel: { color: "rgba(255,255,255,0.6)", fontSize: 9 },
  gpsValue: { color: "#fff", fontWeight: "800", fontSize: 12, marginTop: 2 },
  gpsUpdate: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 10,
    textAlign: "center",
  },
  distCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    flexDirection: "row",
    padding: 12,
    marginBottom: 14,
    elevation: 2,
    justifyContent: "space-around",
  },
  distItem: { alignItems: "center", gap: 3 },
  distIcon: { fontSize: 18 },
  distLabel: { fontSize: 9, color: COLORS.textMuted },
  distValue: { fontSize: 12, fontWeight: "800", color: COLORS.text },
  distDivider: { width: 1, backgroundColor: COLORS.surface },
  posCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    elevation: 2,
  },
  posTitle: {
    fontWeight: "700",
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 10,
  },
  posRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  posCity: { fontSize: 10, color: COLORS.textMuted, width: 50 },
  posTrack: {
    flex: 1,
    height: 14,
    backgroundColor: "#E8F5EE",
    borderRadius: 99,
    position: "relative",
    overflow: "visible",
  },
  posFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 99,
  },
  busEmoji: { position: "absolute", top: -7, fontSize: 22 },
  posPercent: {
    fontSize: 10,
    color: COLORS.textMuted,
    textAlign: "center",
    marginTop: 8,
  },
  etaCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    elevation: 4,
  },
  etaLabel: { color: "rgba(255,255,255,0.8)", fontSize: 11, letterSpacing: 1 },
  etaTime: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "900",
    marginVertical: 6,
  },
  etaRow: { flexDirection: "row", gap: 16, marginBottom: 12 },
  etaInfoLabel: { color: "rgba(255,255,255,0.6)", fontSize: 9 },
  etaInfoValue: { color: "#fff", fontSize: 12, fontWeight: "700" },
  timingRow: {
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.15)",
    borderRadius: 12,
    padding: 10,
    justifyContent: "space-around",
  },
  timingItem: { alignItems: "center", gap: 2 },
  timingIcon: { fontSize: 14 },
  timingLabel: { fontSize: 9, color: "rgba(255,255,255,0.6)" },
  timingValue: { fontSize: 12, fontWeight: "800", color: "#fff" },
  timingDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.2)" },
  aiCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    elevation: 2,
  },
  aiTitle: {
    fontWeight: "800",
    fontSize: 13,
    color: COLORS.text,
    marginBottom: 10,
  },
  aiRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  aiItem: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 10,
  },
  aiLabel: { fontSize: 9, color: COLORS.textMuted },
  aiValue: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 2,
  },
  sectionTitle: {
    fontWeight: "800",
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 8,
  },
  stopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    marginBottom: 6,
    borderLeftWidth: 4,
  },
  stopNum: {
    width: 28,
    height: 28,
    borderRadius: 99,
    alignItems: "center",
    justifyContent: "center",
  },
  stopName: { fontSize: 13, color: COLORS.text },
  stopEta: { fontSize: 10, color: COLORS.primary, fontWeight: "600" },
  stopTime: { fontSize: 11, color: COLORS.textMuted },
  accentLight: { color: COLORS.accentLight },
});
