import { Ionicons } from "@expo/vector-icons"; // For icons
import { LinearGradient } from "expo-linear-gradient"; // For gradient backgrounds
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import * as Progress from "react-native-progress";

export default function Index() {
  const [waterData, setWaterData] = useState({ purity: 0, level: 0 });
  const [loading, setLoading] = useState(true);

  const API_URL =
    "https://api.thingspeak.com/channels/YOUR_CHANNEL_ID/feeds/last.json?api_key=YOUR_API_KEY";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const purityValue = Number(data.field1) || 0;
        const levelValue = Number(data.field2) || 0;

        setWaterData({ purity: purityValue, level: levelValue });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Loading data...</Text>
      </View>
    );
  }

  const isPure = waterData.purity > 70;

  return (
    <LinearGradient colors={["#e3f2fd", "#bbdefb", "#90caf9"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.header}>💧 Water Quality Dashboard</Text>

        {/* Purity Card */}
        <View style={[styles.card, { backgroundColor: isPure ? "#d0f0c0" : "#ffcccc" }]}>
          <Ionicons name="water" size={40} color={isPure ? "green" : "red"} />
          <Text style={styles.cardTitle}>{isPure ? "Water is Pure ✅" : "Contaminated ❌"}</Text>
          <Progress.Circle
            progress={waterData.purity / 100}
            size={100}
            color={isPure ? "green" : "red"}
            showsText={true}
            thickness={8}
            formatText={() => `${waterData.purity}%`}
            style={{ marginVertical: 10 }}
          />
        </View>

        {/* Water Level Card */}
        <View style={styles.card}>
          <Ionicons name="analytics" size={40} color="#1976d2" />
          <Text style={styles.cardTitle}>Water Level</Text>
          <Progress.Bar
            progress={waterData.level / 100}
            width={250}
            color="#1976d2"
            height={15}
            borderRadius={10}
            animated={true}
            style={{ marginVertical: 10 }}
          />
          <Text style={styles.levelText}>{waterData.level}%</Text>
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <Ionicons
            name={isPure ? "checkmark-circle" : "alert-circle"}
            size={50}
            color={isPure ? "green" : "red"}
          />
          <Text style={[styles.statusText, { color: isPure ? "green" : "red" }]}>
            {isPure ? "Safe to Use" : "Needs Treatment"}
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 25,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e3f2fd",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0d47a1",
    marginBottom: 25,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  card: {
    width: 320,
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 8,
    color: "#333",
  },
  levelText: {
    fontSize: 18,
    color: "#1976d2",
    fontWeight: "bold",
  },
  statusCard: {
    width: 280,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 15,
    elevation: 5,
  },
  statusText: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "gray",
  },
});
