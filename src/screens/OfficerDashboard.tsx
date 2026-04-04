import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constants/colors";
import { getDistance, predictArrival } from "../constants/data";

const ALL_PLACES = [
  "Belagavi",
  "Hubli",
  "Dharwad",
  "Mysuru",
  "Bengaluru",
  "Mangaluru",
  "Ballari",
  "Davanagere",
  "Shivamogga",
  "Tumkur",
  "Bidar",
  "Kalaburagi",
  "Vijayapura",
  "Raichur",
  "Koppal",
  "Gadag",
  "Haveri",
  "Hassan",
  "Mandya",
  "Chamarajanagar",
  "Chikkamagaluru",
  "Udupi",
  "Bagalkot",
  "Yadgir",
  "Hunsur",
  "Sakleshpur",
  "Nagamangala",
  "KR Nagar",
  "Piriyapatna",
  "Kushalnagar",
  "Madikeri",
  "Puttur",
  "Sirsi",
  "Karwar",
  "Ankola",
  "Honavar",
  "Bhatkal",
  "Ramanagara",
  "Kolar",
  "Bagewadi",
  "Mutnal",
  "Itagicross",
  "Kittur",
  "Tegur",
  "Ranebennur",
  "Byadgi",
  "Savanur",
  "Hirekerur",
  "Shiggaon",
  "Hangal",
  "Chitradurga",
  "Sira",
  "Channapatna",
  "Maddur",
];

const STATUSES = ["On Time", "Delayed", "Cancelled"];

const OFFICER_PLACES: Record<string, string[]> = {
  officer1: [
    "Belagavi",
    "Hubli",
    "Dharwad",
    "Mysuru",
    "Bengaluru",
    "Mangaluru",
    "Hassan",
    "Davanagere",
    "Shivamogga",
    "Tumkur",
  ],
  officer2: [
    "Ballari",
    "Raichur",
    "Koppal",
    "Gadag",
    "Haveri",
    "Bidar",
    "Kalaburagi",
    "Vijayapura",
    "Bagalkot",
    "Yadgir",
  ],
  admin: [
    "Belagavi",
    "Hubli",
    "Dharwad",
    "Mysuru",
    "Bengaluru",
    "Mangaluru",
    "Hassan",
    "Davanagere",
    "Shivamogga",
    "Tumkur",
  ],
};

// ⭐ Date label helper
const getDateLabel = (dateKey: string): string => {
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  const dayBefore = new Date(Date.now() - 172800000)
    .toISOString()
    .split("T")[0];
  if (dateKey === today) return "Today";
  if (dateKey === yesterday) return "Yesterday";
  if (dateKey === dayBefore) return "Day Before";
  return dateKey;
};

export default function OfficerDashboard({
  officer,
  onNewEntry,
  onLogout,
}: any) {
  const [fromText, setFromText] = useState("");
  const [toText, setToText] = useState("");
  const [fromSugg, setFromSugg] = useState<string[]>([]);
  const [toSugg, setToSugg] = useState<string[]>([]);
  const [departure, setDeparture] = useState("");
  const [ampm, setAmpm] = useState<"AM" | "PM">("AM");
  const [status, setStatus] = useState("On Time");
  const [entries, setEntries] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"form" | "history">("form");

  const myPlaces = OFFICER_PLACES[officer.username] || ALL_PLACES.slice(0, 10);

  const filterPlaces = (text: string) => {
    if (text.length < 2) return [];
    return ALL_PLACES.filter((p) =>
      p.toLowerCase().startsWith(text.toLowerCase()),
    ).slice(0, 5);
  };

  const handleFromChange = (text: string) => {
    setFromText(text);
    setFromSugg(filterPlaces(text));
  };
  const handleToChange = (text: string) => {
    setToText(text);
    setToSugg(filterPlaces(text));
  };

  const handleSubmit = () => {
    if (!fromText || !toText || !departure) {
      Alert.alert("Error", "Please fill From, To and Departure time!");
      return;
    }
    const predictedArrival = predictArrival(fromText, toText, departure, ampm);
    const dist = getDistance(fromText, toText);
    const now = new Date();

    const newEntry = {
      id: Date.now(),
      from: fromText,
      to: toText,
      departure: `${departure} ${ampm}`,
      arrival: predictedArrival,
      status,
      eta: dist
        ? `${Math.round((dist.km / dist.avgSpeedKmh) * 60)} min`
        : "N/A",
      km: dist?.km || 0,
      travelTime: dist?.time || "N/A",
      time: now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date: now.toLocaleDateString("en-IN"),
      dateKey: now.toISOString().split("T")[0],
    };

    setEntries((prev) => [newEntry, ...prev]);
    onNewEntry(newEntry);

    setFromText("");
    setToText("");
    setDeparture("");
    setAmpm("AM");
    setFromSugg([]);
    setToSugg([]);
    setStatus("On Time");

    Alert.alert(
      "✅ Entry Saved!",
      `🚌 ${fromText} → ${toText}\n🚀 Departs: ${departure} ${ampm}\n⏰ AI Arrival: ${predictedArrival}`,
    );
    setActiveTab("history");
  };

  // ⭐ Group entries by date
  const groupedDates = [
    "all",
    ...Array.from(new Set(entries.map((e: any) => e.dateKey))),
  ];

  const filteredEntries =
    selectedDate === "all"
      ? entries
      : entries.filter((e: any) => e.dateKey === selectedDate);

  // ⭐ Stats
  const todayKey = new Date().toISOString().split("T")[0];
  const todayCount = entries.filter((e) => e.dateKey === todayKey).length;
  const totalCount = entries.length;
  const onTimeCount = entries.filter((e) => e.status === "On Time").length;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>👮 Officer Dashboard</Text>
          <Text style={styles.subtitle}>
            {officer.name} • {officer.depot}
          </Text>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{todayCount}</Text>
          <Text style={styles.statLabel}>Today</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{totalCount}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: COLORS.primary }]}>
            {onTimeCount}
          </Text>
          <Text style={styles.statLabel}>On Time</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: COLORS.danger }]}>
            {entries.filter((e) => e.status === "Delayed").length}
          </Text>
          <Text style={styles.statLabel}>Delayed</Text>
        </View>
      </View>

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "form" && styles.tabActive]}
          onPress={() => setActiveTab("form")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "form" && styles.tabTextActive,
            ]}
          >
            ➕ New Entry
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "history" && styles.tabActive]}
          onPress={() => setActiveTab("history")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "history" && styles.tabTextActive,
            ]}
          >
            📋 History ({totalCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── FORM TAB ── */}
      {activeTab === "form" && (
        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Assigned Places */}
          <View style={styles.placesCard}>
            <Text style={styles.cardTitle}>
              📍 Assigned Places — Tap to fill
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {myPlaces.map((place: string) => (
                <TouchableOpacity
                  key={place}
                  style={styles.placeChip}
                  onPress={() => {
                    if (!fromText) {
                      setFromText(place);
                      setFromSugg([]);
                    } else if (!toText) {
                      setToText(place);
                      setToSugg([]);
                    }
                  }}
                >
                  <Text style={styles.placeChipText}>📍 {place}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Form */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🚌 Bus Entry Form</Text>

            <Text style={styles.label}>👮 Officer</Text>
            <View style={styles.officerNameBox}>
              <Text style={styles.officerNameText}>✅ {officer.name}</Text>
            </View>

            <Text style={styles.label}>🟢 From</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Belagavi"
              placeholderTextColor={COLORS.textMuted}
              value={fromText}
              onChangeText={handleFromChange}
            />
            {fromSugg.length > 0 && (
              <View style={styles.suggBox}>
                {fromSugg.map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={styles.suggItem}
                    onPress={() => {
                      setFromText(s);
                      setFromSugg([]);
                    }}
                  >
                    <Text style={styles.suggText}>📍 {s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={styles.label}>🔴 To</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Hubli"
              placeholderTextColor={COLORS.textMuted}
              value={toText}
              onChangeText={handleToChange}
            />
            {toSugg.length > 0 && (
              <View style={styles.suggBox}>
                {toSugg.map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={styles.suggItem}
                    onPress={() => {
                      setToText(s);
                      setToSugg([]);
                    }}
                  >
                    <Text style={styles.suggText}>📍 {s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {fromText !== "" && toText !== "" && (
              <View style={styles.routePreview}>
                <Text style={styles.routePreviewText}>
                  🚌 {fromText} → {toText}
                </Text>
                {(() => {
                  const dist = getDistance(fromText, toText);
                  if (!dist)
                    return (
                      <Text style={styles.routePreviewSub}>
                        Distance not available
                      </Text>
                    );
                  return (
                    <Text style={styles.routePreviewSub}>
                      📏 {dist.km} km • 🕐 {dist.time}
                    </Text>
                  );
                })()}
              </View>
            )}

            <Text style={styles.label}>🚀 Departure Time</Text>
            <View style={styles.timeRow}>
              <TextInput
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                placeholder="e.g. 2:30"
                placeholderTextColor={COLORS.textMuted}
                value={departure}
                onChangeText={setDeparture}
                keyboardType="numbers-and-punctuation"
              />
              <TouchableOpacity
                onPress={() => setAmpm("AM")}
                style={[
                  styles.ampmBtn,
                  {
                    backgroundColor:
                      ampm === "AM" ? COLORS.primary : COLORS.surface,
                    borderColor: ampm === "AM" ? COLORS.primary : "#E2E8F0",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.ampmText,
                    { color: ampm === "AM" ? "#fff" : COLORS.textMuted },
                  ]}
                >
                  AM
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setAmpm("PM")}
                style={[
                  styles.ampmBtn,
                  {
                    backgroundColor:
                      ampm === "PM" ? COLORS.primary : COLORS.surface,
                    borderColor: ampm === "PM" ? COLORS.primary : "#E2E8F0",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.ampmText,
                    { color: ampm === "PM" ? "#fff" : COLORS.textMuted },
                  ]}
                >
                  PM
                </Text>
              </TouchableOpacity>
            </View>

            {fromText !== "" &&
              toText !== "" &&
              departure !== "" &&
              departure.includes(":") && (
                <View style={styles.aiPreviewBox}>
                  <Text style={styles.aiPreviewLabel}>
                    🤖 AI Predicted Arrival:
                  </Text>
                  <Text style={styles.aiPreviewTime}>
                    ⏰ {predictArrival(fromText, toText, departure, ampm)}
                  </Text>
                  <Text style={styles.aiPreviewSub}>
                    Based on {getDistance(fromText, toText)?.km || "?"} km route
                  </Text>
                </View>
              )}

            <Text style={styles.label}>Status</Text>
            <View style={styles.statusRow}>
              {STATUSES.map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setStatus(s)}
                  style={[
                    styles.statusChip,
                    {
                      backgroundColor:
                        status === s
                          ? s === "On Time"
                            ? "#DEF7EC"
                            : s === "Delayed"
                              ? "#FEF3C7"
                              : "#FEE2E2"
                          : COLORS.surface,
                      borderWidth: status === s ? 2 : 0,
                      borderColor:
                        s === "On Time"
                          ? COLORS.primary
                          : s === "Delayed"
                            ? "#92400E"
                            : COLORS.danger,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusChipText,
                      {
                        color:
                          s === "On Time"
                            ? COLORS.primary
                            : s === "Delayed"
                              ? "#92400E"
                              : COLORS.danger,
                      },
                    ]}
                  >
                    {s === "On Time" ? "✅" : s === "Delayed" ? "⚠️" : "❌"} {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitBtnText}>💾 Save Entry</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 30 }} />
        </ScrollView>
      )}

      {/* ── HISTORY TAB ── */}
      {activeTab === "history" && (
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          {entries.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={{ fontSize: 40 }}>📋</Text>
              <Text style={styles.emptyTitle}>No entries yet</Text>
              <Text style={styles.emptySub}>
                Go to New Entry tab to add bus data
              </Text>
            </View>
          ) : (
            <>
              {/* ⭐ Date Filter */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginBottom: 14 }}
              >
                {groupedDates.map((date) => (
                  <TouchableOpacity
                    key={date}
                    onPress={() => setSelectedDate(date)}
                    style={[
                      styles.dateChip,
                      {
                        backgroundColor:
                          selectedDate === date
                            ? COLORS.primary
                            : COLORS.surface,
                        borderColor: COLORS.primary,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dateChipText,
                        {
                          color:
                            selectedDate === date ? "#fff" : COLORS.primary,
                        },
                      ]}
                    >
                      {date === "all" ? "📋 All" : `📅 ${getDateLabel(date)}`}
                    </Text>
                    {date !== "all" && (
                      <Text
                        style={[
                          styles.dateChipCount,
                          {
                            color:
                              selectedDate === date
                                ? "rgba(255,255,255,0.7)"
                                : COLORS.textMuted,
                          },
                        ]}
                      >
                        {entries.filter((e) => e.dateKey === date).length}{" "}
                        entries
                      </Text>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Entries */}
              {filteredEntries.map((entry) => (
                <View key={entry.id} style={styles.entryCard}>
                  <View style={styles.entryTop}>
                    <Text style={styles.entryRoute}>
                      🚌 {entry.from} → {entry.to}
                    </Text>
                    <View
                      style={[
                        styles.entryBadge,
                        {
                          backgroundColor:
                            entry.status === "On Time"
                              ? "#DEF7EC"
                              : entry.status === "Delayed"
                                ? "#FEF3C7"
                                : "#FEE2E2",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.entryBadgeText,
                          {
                            color:
                              entry.status === "On Time"
                                ? COLORS.primary
                                : entry.status === "Delayed"
                                  ? "#92400E"
                                  : COLORS.danger,
                          },
                        ]}
                      >
                        {entry.status}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.entryDetail}>
                    🚀 {entry.departure} • ⏰ {entry.arrival}
                  </Text>
                  {entry.km > 0 && (
                    <Text style={styles.entryDetail}>
                      📏 {entry.km} km • 🕐 {entry.travelTime}
                    </Text>
                  )}
                  <Text style={styles.entryTime}>
                    📅 {getDateLabel(entry.dateKey)} • 🕐 {entry.time}
                  </Text>
                </View>
              ))}
            </>
          )}

          <View style={{ height: 30 }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.primaryDark,
    padding: 20,
    paddingTop: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { color: "#fff", fontSize: 17, fontWeight: "800" },
  subtitle: { color: "rgba(255,255,255,0.7)", fontSize: 11, marginTop: 2 },
  logoutBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  // Stats
  statsRow: {
    backgroundColor: COLORS.primaryDark,
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingBottom: 14,
    justifyContent: "space-around",
  },
  statItem: { alignItems: "center" },
  statNum: { color: "#fff", fontSize: 20, fontWeight: "900" },
  statLabel: { color: "rgba(255,255,255,0.6)", fontSize: 9, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.2)" },
  // Tabs
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
  },
  tab: { flex: 1, padding: 12, alignItems: "center" },
  tabActive: { borderBottomWidth: 2, borderBottomColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: "600", color: COLORS.textMuted },
  tabTextActive: { color: COLORS.primary, fontWeight: "800" },
  scroll: { flex: 1, padding: 14 },
  placesCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 10,
  },
  placeChip: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  placeChipText: { fontSize: 11, color: COLORS.primary, fontWeight: "600" },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    elevation: 3,
  },
  officerNameBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  officerNameText: { fontSize: 14, fontWeight: "700", color: COLORS.primary },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.bg,
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: COLORS.text,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    marginBottom: 4,
  },
  suggBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 10,
    elevation: 4,
    overflow: "hidden",
  },
  suggItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
  },
  suggText: { fontSize: 13, color: COLORS.text, fontWeight: "600" },
  routePreview: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    alignItems: "center",
  },
  routePreviewText: { fontSize: 15, fontWeight: "800", color: COLORS.primary },
  routePreviewSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },
  timeRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginBottom: 14,
  },
  ampmBtn: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  ampmText: { fontWeight: "800", fontSize: 14 },
  aiPreviewBox: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    alignItems: "center",
  },
  aiPreviewLabel: { color: "rgba(255,255,255,0.7)", fontSize: 11 },
  aiPreviewTime: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 4,
  },
  aiPreviewSub: { color: "rgba(255,255,255,0.5)", fontSize: 10, marginTop: 4 },
  statusRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  statusChip: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  statusChipText: { fontSize: 11, fontWeight: "700" },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    elevation: 2,
  },
  submitBtnText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  // History
  emptyBox: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 40,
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
  dateChip: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    marginBottom: 4,
  },
  dateChipText: { fontSize: 12, fontWeight: "700" },
  dateChipCount: { fontSize: 9, marginTop: 2 },
  entryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    elevation: 2,
  },
  entryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  entryRoute: { fontWeight: "800", fontSize: 13, color: COLORS.text },
  entryBadge: { borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3 },
  entryBadgeText: { fontSize: 10, fontWeight: "700" },
  entryDetail: { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },
  entryTime: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
});
