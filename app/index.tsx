import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS } from "../src/constants/colors";
import ConductorDashboard from "../src/screens/Conductordashboard";
import HomeScreen from "../src/screens/HomeScreen";
import LoginScreen from "../src/screens/LoginScreen";
import OfficerDashboard from "../src/screens/OfficerDashboard";
import SettingsScreen from "../src/screens/SettingsScreen";
import SplashScreen from "../src/screens/SplashScreen";
import StopsScreen from "../src/screens/StopsScreen";
import TrackingScreen from "../src/screens/TrackingScreen";

type Screen = "home" | "track" | "stops" | "settings";
type AppState = "splash" | "login" | "student" | "officer" | "conductor";

const STORAGE_KEY = "ksrtc_entries_v2";

export default function Index() {
  const [appState, setAppState] = useState<AppState>("splash");
  const [activeScreen, setActiveScreen] = useState<Screen>("home");
  const [officer, setOfficer] = useState<any>(null);
  const [student, setStudent] = useState<any>(null);
  const [conductor, setConductor] = useState<any>(null);
  const [busEntries, setBusEntries] = useState<any[]>([]);
  const [selectedBus, setSelectedBus] = useState<any>(null);
  const [conductorLocation, setConductorLocation] = useState<any>(null);
  const [tripActive, setTripActive] = useState(false);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) setBusEntries(JSON.parse(saved));
    } catch (e) {}
  };

  const saveEntry = async (entry: any) => {
    try {
      const updated = [entry, ...busEntries];
      setBusEntries(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {}
  };

  if (appState === "splash") {
    return <SplashScreen onDone={() => setAppState("login")} />;
  }

  if (appState === "login") {
    return (
      <LoginScreen
        onOfficerLogin={(o: any) => {
          setOfficer(o);
          setAppState("officer");
        }}
        onStudentLogin={(s: any) => {
          setStudent(s);
          setActiveScreen("home");
          setAppState("student");
        }}
        onConductorLogin={(c: any) => {
          setConductor(c);
          setAppState("conductor");
        }}
      />
    );
  }

  if (appState === "officer") {
    return (
      <OfficerDashboard
        officer={officer}
        busEntries={busEntries}
        onNewEntry={(entry: any) => saveEntry(entry)}
        onLogout={() => {
          setOfficer(null);
          setAppState("login");
        }}
      />
    );
  }

  if (appState === "conductor") {
    return (
      <ConductorDashboard
        conductor={conductor}
        busEntries={busEntries}
        onLocationUpdate={(loc: any) => {
          setConductorLocation(loc);
          setTripActive(true);
        }}
        onTripEnd={() => {
          setConductorLocation(null);
          setTripActive(false);
        }}
        onLogout={() => {
          setConductor(null);
          setConductorLocation(null);
          setTripActive(false);
          setAppState("login");
        }}
      />
    );
  }

  const nav = {
    navigate: (s: string, bus?: any) => {
      if (bus) setSelectedBus(bus);
      setActiveScreen(s as Screen);
    },
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case "home":
        return <HomeScreen navigation={nav} busEntries={busEntries} />;
      case "track":
        return (
          <TrackingScreen
            selectedBus={selectedBus}
            conductorLocation={tripActive ? conductorLocation : null}
          />
        );
      case "stops":
        return <StopsScreen />;
      case "settings":
        return <SettingsScreen student={student} />;
    }
  };

  const tabs = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "track", icon: "🎯", label: "Track" },
    { id: "stops", icon: "🚏", label: "Stops" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.studentBar}>
        <Text style={styles.studentText}>
          🎓 {student?.name || "Passenger"}
        </Text>
        <TouchableOpacity
          onPress={() => {
            setStudent(null);
            setAppState("login");
          }}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>{renderScreen()}</View>
      <View style={styles.bottomNav}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabBtn}
            onPress={() => setActiveScreen(tab.id as Screen)}
          >
            <Text
              style={[
                styles.tabIcon,
                activeScreen === tab.id && styles.tabIconActive,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeScreen === tab.id && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
            {activeScreen === tab.id && <View style={styles.tabDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  studentBar: {
    backgroundColor: COLORS.info,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  studentText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  logoutText: { color: "rgba(255,255,255,0.8)", fontSize: 11 },
  content: { flex: 1 },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: COLORS.surface,
    paddingBottom: 4,
    elevation: 10,
  },
  tabBtn: { flex: 1, alignItems: "center", paddingVertical: 8 },
  tabIcon: { fontSize: 20, opacity: 0.4 },
  tabIconActive: { fontSize: 24, opacity: 1 },
  tabLabel: {
    fontSize: 9,
    color: COLORS.textMuted,
    fontWeight: "500",
    marginTop: 2,
  },
  tabLabelActive: { color: COLORS.primary, fontWeight: "800" },
  tabDot: {
    width: 4,
    height: 4,
    borderRadius: 99,
    backgroundColor: COLORS.primary,
    marginTop: 2,
  },
});
