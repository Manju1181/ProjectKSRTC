import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

const { width } = Dimensions.get("window");

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const busAnim = useRef(new Animated.Value(-80)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(busAnim, {
          toValue: width + 80,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(busAnim, {
          toValue: -80,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(onDone, 3500);
    return () => clearTimeout(timer);
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      {/* Road + Bus */}
      <View style={styles.road}>
        <Animated.Text
          style={[styles.bus, { transform: [{ translateX: busAnim }] }]}
        >
          🚌
        </Animated.Text>
      </View>

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoSection,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.logoBox}>
          <Text style={styles.logoEmoji}>🚏</Text>
        </View>
        <Text style={styles.appName}>KSRTC</Text>
        <Text style={styles.appSubtitle}>SMART TRANSIT</Text>
        <Text style={styles.appTagline}>AI-Powered Rural Bus Prediction</Text>
      </Animated.View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[styles.progressFill, { width: progressWidth }]}
          />
        </View>
        <Text style={styles.loadingText}>Loading AI Engine...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  road: {
    position: "absolute",
    bottom: 130,
    width: "100%",
    height: 40,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
  },
  bus: { fontSize: 32, position: "absolute" },
  logoSection: { alignItems: "center", marginBottom: 60 },
  logoBox: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  logoEmoji: { fontSize: 44 },
  appName: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 2,
  },
  appSubtitle: {
    color: COLORS.accentLight,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 4,
    marginTop: 4,
  },
  appTagline: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    letterSpacing: 1,
    marginTop: 8,
  },
  progressContainer: {
    position: "absolute",
    bottom: 70,
    width: "70%",
  },
  progressTrack: {
    height: 4,
    borderRadius: 99,
    backgroundColor: "rgba(255,255,255,0.15)",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 99,
    backgroundColor: COLORS.accentLight,
  },
  loadingText: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 10,
    textAlign: "center",
    marginTop: 8,
    letterSpacing: 1,
  },
});
