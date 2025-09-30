import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import * as Progress from "react-native-progress";

export default function App() {
  const [waterData, setWaterData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Replace with your ThingSpeak/Blynk endpoint
  const API_URL =
    "https://api.thingspeak.com/channels/YOUR_CHANNEL_ID/feeds/last.json?api_key=YOUR_API_KEY";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        // Map your ThingSpeak fields correctly
        setWaterData({
          purity: parseInt(data.field1), // Example: Field1 = purity
          level: parseInt(data.field2), // Example: Field2 = level
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-blue-50">
        <ActivityIndicator size="large" color="blue" />
        <Text className="mt-3 text-gray-600">Loading data...</Text>
      </View>
    );
  }

  if (!waterData) {
    return (
      <View className="flex-1 justify-center items-center bg-red-50">
        <Text className="text-red-500 text-xl">Error fetching data</Text>
      </View>
    );
  }

  const isPure = waterData.purity > 70; // Change threshold if needed

  return (
    <ScrollView className="flex-1 bg-blue-50 p-5">
      <View className="items-center mt-10">
        <Text className="text-2xl font-bold mb-4">Water Quality Monitor</Text>

        <View
          className={`p-4 rounded-2xl w-72 ${
            isPure ? "bg-green-200" : "bg-red-200"
          }`}
        >
          <Text className="text-xl text-center font-semibold">
            {isPure ? "Water is Pure ✅" : "Water is Contaminated ❌"}
          </Text>
          <Text className="text-lg text-center mt-2">
            Purity: {waterData.purity}%
          </Text>
        </View>

        <View className="mt-8 w-72">
          <Text className="text-center text-lg mb-2">
            Water Level: {waterData.level}%
          </Text>
          <Progress.Bar
            progress={waterData.level / 100}
            width={250}
            color="blue"
          />
        </View>
      </View>
    </ScrollView>
  );
}
