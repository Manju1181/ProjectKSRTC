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

const OFFICER_CREDENTIALS = [
  {
    username: "officer1",
    password: "KSRTC@1234",
    name: "Rajesh Kumar",
    depot: "Mysuru Depot",
  },
  {
    username: "officer2",
    password: "KSRTC@5678",
    name: "Suresh Nayak",
    depot: "Hubli Depot",
  },
  {
    username: "admin",
    password: "Admin@9999",
    name: "Admin Officer",
    depot: "Head Office",
  },
];

const CONDUCTOR_CREDENTIALS = [
  {
    username: "conductor1",
    password: "COND@1234",
    name: "Ramesh B",
    busNo: "KA-01-1234",
  },
  {
    username: "conductor2",
    password: "COND@5678",
    name: "Sunil Kumar",
    busNo: "KA-01-5678",
  },
  {
    username: "conductor3",
    password: "COND@9999",
    name: "Mahesh R",
    busNo: "KA-01-9999",
  },
];

type LoginMode = "select" | "officer" | "student" | "conductor";

export default function LoginScreen({
  onOfficerLogin,
  onStudentLogin,
  onConductorLogin,
}: any) {
  const [mode, setMode] = useState<LoginMode>("select");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleOfficerLogin = () => {
    const found = OFFICER_CREDENTIALS.find(
      (o) => o.username === username && o.password === password,
    );
    if (found) {
      onOfficerLogin(found);
    } else {
      Alert.alert("Login Failed", "Invalid username or password!");
    }
  };

  const handleStudentLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password!");
      return;
    }
    onStudentLogin({ name: email.split("@")[0], email });
  };

  const handleConductorLogin = () => {
    const found = CONDUCTOR_CREDENTIALS.find(
      (c) => c.username === username && c.password === password,
    );
    if (found) {
      onConductorLogin(found);
    } else {
      Alert.alert("Login Failed", "Invalid username or password!");
    }
  };

  const resetForm = () => {
    setUsername("");
    setPassword("");
    setEmail("");
    setShowPass(false);
  };

  // ── SELECT SCREEN ──────────────────────────────────────
  if (mode === "select") {
    return (
      <View style={styles.container}>
        {/* ⭐ Top section — smaller */}
        <View style={styles.topSection}>
          <Text style={styles.busIcon}>🚌</Text>
          <Text style={styles.appName}>KSRTC Smart Transit</Text>
          <Text style={styles.appSub}>
            AI Based Rural Bus Arrival Prediction
          </Text>
        </View>

        {/* ⭐ Cards section — neeche */}
        <View style={styles.cardsSection}>
          <Text style={styles.selectLabel}>Select Your Role</Text>

          <TouchableOpacity
            style={styles.roleCard}
            onPress={() => {
              resetForm();
              setMode("officer");
            }}
          >
            <View style={[styles.roleIconBox, { backgroundColor: "#E8F5E9" }]}>
              <Text style={styles.roleIcon}>👮</Text>
            </View>
            <View style={styles.roleInfo}>
              <Text style={styles.roleTitle}>Officer Login</Text>
              <Text style={styles.roleDesc}>
                KSRTC Depot Officer — Enter bus data
              </Text>
            </View>
            <Text style={styles.roleArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, { borderColor: "#FF8C00" }]}
            onPress={() => {
              resetForm();
              setMode("conductor");
            }}
          >
            <View style={[styles.roleIconBox, { backgroundColor: "#FFF3E0" }]}>
              <Text style={styles.roleIcon}>🚌</Text>
            </View>
            <View style={styles.roleInfo}>
              <Text style={styles.roleTitle}>Conductor Login</Text>
              <Text style={styles.roleDesc}>
                Bus Conductor — Share live location
              </Text>
            </View>
            <Text style={[styles.roleArrow, { color: "#FF8C00" }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, { borderColor: "#1565C0" }]}
            onPress={() => {
              resetForm();
              setMode("student");
            }}
          >
            <View style={[styles.roleIconBox, { backgroundColor: "#E3F2FD" }]}>
              <Text style={styles.roleIcon}>🎓</Text>
            </View>
            <View style={styles.roleInfo}>
              <Text style={styles.roleTitle}>Passenger Login</Text>
              <Text style={styles.roleDesc}>Track live buses in real time</Text>
            </View>
            <Text style={[styles.roleArrow, { color: "#1565C0" }]}>›</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Powered by LSTM AI • 94.2% Accuracy</Text>
      </View>
    );
  }

  // ── OFFICER LOGIN ──────────────────────────────────────
  if (mode === "officer") {
    return (
      <ScrollView
        style={styles.formContainer}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[styles.formHeader, { backgroundColor: COLORS.primaryDark }]}
        >
          <TouchableOpacity
            onPress={() => setMode("select")}
            style={styles.backBtn}
          >
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={styles.formHeaderIcon}>👮</Text>
          <Text style={styles.formHeaderTitle}>Officer Login</Text>
          <Text style={styles.formHeaderSub}>KSRTC Depot Officer</Text>
        </View>
        <View style={styles.formBody}>
          <Text style={styles.formLabel}>Username</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter username"
            placeholderTextColor={COLORS.textMuted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          <Text style={styles.formLabel}>Password</Text>
          <View style={styles.passRow}>
            <TextInput
              style={[styles.formInput, { flex: 1, marginBottom: 0 }]}
              placeholder="Enter password"
              placeholderTextColor={COLORS.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
            />
            <TouchableOpacity
              style={styles.eyeBtn}
              onPress={() => setShowPass(!showPass)}
            >
              <Text style={styles.eyeText}>{showPass ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleOfficerLogin}
          >
            <Text style={styles.loginBtnText}>Login as Officer 👮</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // ── CONDUCTOR LOGIN ────────────────────────────────────
  if (mode === "conductor") {
    return (
      <ScrollView
        style={styles.formContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.formHeader, { backgroundColor: "#E65100" }]}>
          <TouchableOpacity
            onPress={() => setMode("select")}
            style={styles.backBtn}
          >
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={styles.formHeaderIcon}>🚌</Text>
          <Text style={styles.formHeaderTitle}>Conductor Login</Text>
          <Text style={styles.formHeaderSub}>Share Live Bus Location</Text>
        </View>
        <View style={styles.formBody}>
          <Text style={styles.formLabel}>Username</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter username"
            placeholderTextColor={COLORS.textMuted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          <Text style={styles.formLabel}>Password</Text>
          <View style={styles.passRow}>
            <TextInput
              style={[styles.formInput, { flex: 1, marginBottom: 0 }]}
              placeholder="Enter password"
              placeholderTextColor={COLORS.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
            />
            <TouchableOpacity
              style={styles.eyeBtn}
              onPress={() => setShowPass(!showPass)}
            >
              <Text style={styles.eyeText}>{showPass ? "🙈" : "👁️"}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: "#E65100" }]}
            onPress={handleConductorLogin}
          >
            <Text style={styles.loginBtnText}>Login as Conductor 🚌</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  // ── PASSENGER LOGIN ──────────────────────────────────────
  return (
    <ScrollView
      style={styles.formContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.formHeader, { backgroundColor: "#1565C0" }]}>
        <TouchableOpacity
          onPress={() => setMode("select")}
          style={styles.backBtn}
        >
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.formHeaderIcon}>🎓</Text>
        <Text style={styles.formHeaderTitle}>Passenger Login</Text>
        <Text style={styles.formHeaderSub}>Track Live Buses</Text>
      </View>
      <View style={styles.formBody}>
        <Text style={styles.formLabel}>Email Address</Text>
        <TextInput
          style={styles.formInput}
          placeholder="Enter your email"
          placeholderTextColor={COLORS.textMuted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <Text style={styles.formLabel}>Password</Text>
        <View style={styles.passRow}>
          <TextInput
            style={[styles.formInput, { flex: 1, marginBottom: 0 }]}
            placeholder="Enter password"
            placeholderTextColor={COLORS.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
          />
          <TouchableOpacity
            style={styles.eyeBtn}
            onPress={() => setShowPass(!showPass)}
          >
            <Text style={styles.eyeText}>{showPass ? "🙈" : "👁️"}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={[styles.loginBtn, { backgroundColor: "#1565C0" }]}
          onPress={handleStudentLogin}
        >
          <Text style={styles.loginBtnText}>Login as Passenger 🎓</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  // ⭐ Top section — green background, compact
  topSection: {
    backgroundColor: COLORS.primaryDark,
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: "center",
  },
  busIcon: { fontSize: 56, marginBottom: 10 },
  appName: {
    fontSize: 26,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
  },
  appSub: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    marginTop: 6,
  },
  // ⭐ Cards section — white background
  cardsSection: {
    flex: 1,
    padding: 20,
    paddingTop: 24,
  },
  selectLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textMuted,
    marginBottom: 14,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  roleCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    elevation: 3,
  },
  roleIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  roleIcon: { fontSize: 26 },
  roleInfo: { flex: 1, marginLeft: 12 },
  roleTitle: { fontSize: 15, fontWeight: "800", color: COLORS.text },
  roleDesc: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  roleArrow: { fontSize: 28, color: COLORS.primary, fontWeight: "300" },
  footer: {
    textAlign: "center",
    fontSize: 10,
    color: COLORS.textMuted,
    paddingBottom: 16,
  },
  // Form screens
  formContainer: { flex: 1, backgroundColor: COLORS.bg },
  formHeader: { padding: 24, paddingTop: 55, alignItems: "center" },
  backBtn: { position: "absolute", top: 55, left: 16, padding: 8 },
  backText: { color: "rgba(255,255,255,0.8)", fontSize: 16, fontWeight: "600" },
  formHeaderIcon: { fontSize: 48, marginBottom: 8 },
  formHeaderTitle: { fontSize: 22, fontWeight: "900", color: "#fff" },
  formHeaderSub: { fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 4 },
  formBody: { padding: 20 },
  formLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 6,
    marginTop: 12,
  },
  formInput: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: COLORS.text,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    marginBottom: 4,
    elevation: 1,
  },
  passRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  eyeBtn: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
  },
  eyeText: { fontSize: 18 },
  loginBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginTop: 24,
    elevation: 3,
  },
  loginBtnText: { color: "#fff", fontWeight: "800", fontSize: 15 },
});
