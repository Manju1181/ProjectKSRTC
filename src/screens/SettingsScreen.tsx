import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function SettingsScreen({ student }: any) {
  const [busAlert, setBusAlert] = useState(true);
  const [delayAlert, setDelayAlert] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);
  const [language, setLanguage] = useState("English");

  const languages = ["English", "Kannada", "Hindi"];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Settings</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* User Profile */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 32 }}>🎓</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>
              {student?.name || "Passenger"}
            </Text>
            <Text style={styles.profileEmail}>
              {student?.email || "passenger@ksrtc.in"}
            </Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingIconBox}>
                <Text style={{ fontSize: 20 }}>🔔</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>Bus Arrival Alert</Text>
                <Text style={styles.settingDesc}>
                  Notify 5 min before arrival
                </Text>
              </View>
              <Switch
                value={busAlert}
                onValueChange={setBusAlert}
                trackColor={{ true: COLORS.primary }}
                thumbColor={busAlert ? "#fff" : "#f4f3f4"}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingIconBox}>
                <Text style={{ fontSize: 20 }}>⚠️</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>Delay Alerts</Text>
                <Text style={styles.settingDesc}>
                  Get notified on bus delays
                </Text>
              </View>
              <Switch
                value={delayAlert}
                onValueChange={setDelayAlert}
                trackColor={{ true: COLORS.primary }}
                thumbColor={delayAlert ? "#fff" : "#f4f3f4"}
              />
            </View>
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PREFERENCES</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingIconBox}>
                <Text style={{ fontSize: 20 }}>📥</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>Offline Mode</Text>
                <Text style={styles.settingDesc}>
                  Download schedules locally
                </Text>
              </View>
              <Switch
                value={offlineMode}
                onValueChange={setOfflineMode}
                trackColor={{ true: COLORS.primary }}
                thumbColor={offlineMode ? "#fff" : "#f4f3f4"}
              />
            </View>

            <View style={styles.divider} />

            {/* Language Selector */}
            <View style={styles.settingCol}>
              <View style={styles.settingRow}>
                <View style={styles.settingIconBox}>
                  <Text style={{ fontSize: 20 }}>🌐</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.settingTitle}>Language</Text>
                  <Text style={styles.settingDesc}>Currently: {language}</Text>
                </View>
              </View>
              <View style={styles.langRow}>
                {languages.map((lang) => (
                  <TouchableOpacity
                    key={lang}
                    onPress={() => {
                      setLanguage(lang);
                      Alert.alert(
                        "Language Changed",
                        `Language set to ${lang}`,
                      );
                    }}
                    style={[
                      styles.langBtn,
                      {
                        backgroundColor:
                          language === lang ? COLORS.primary : COLORS.surface,
                        borderColor:
                          language === lang ? COLORS.primary : "#E2E8F0",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.langBtnText,
                        {
                          color: language === lang ? "#fff" : COLORS.textMuted,
                        },
                      ]}
                    >
                      {lang}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingIconBox}>
                <Text style={{ fontSize: 20 }}>ℹ️</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>App Version</Text>
                <Text style={styles.settingDesc}>
                  KSRTC Smart Transit v1.0.0
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingIconBox}>
                <Text style={{ fontSize: 20 }}>🤖</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>AI Engine</Text>
                <Text style={styles.settingDesc}>
                  LSTM Neural Network • Accuracy: 94.2%
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={() =>
                Alert.alert(
                  "KSRTC Helpline",
                  "Call: 1800-425-1663\nAvailable 24/7",
                )
              }
            >
              <View style={styles.settingIconBox}>
                <Text style={{ fontSize: 20 }}>📞</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>KSRTC Helpline</Text>
                <Text style={styles.settingDesc}>
                  1800-425-1663 (Toll Free)
                </Text>
              </View>
              <Text style={{ color: COLORS.textMuted, fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.primaryDark,
    padding: 20,
    paddingTop: 50,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "800" },
  scroll: { flex: 1, padding: 16 },
  profileCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: { color: "#fff", fontWeight: "800", fontSize: 16 },
  profileEmail: { color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 },
  editBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  editBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  section: { marginBottom: 16 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 2,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  settingCol: { padding: 14 },
  settingIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  settingTitle: { fontSize: 14, fontWeight: "700", color: COLORS.text },
  settingDesc: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: COLORS.surface, marginLeft: 66 },
  langRow: { flexDirection: "row", gap: 8, marginTop: 10, marginLeft: 52 },
  langBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  langBtnText: { fontSize: 12, fontWeight: "700" },
});
