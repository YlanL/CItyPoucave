import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

import LeafletMap from "@/components/LeafletMap";
import API_CONFIG from "@/config/api";
import { useState } from "react";
export default function MapScreen() {
  const router = useRouter();

     const mesPoints = [
  { id: 1, lat: 48.8584, lng: 2.2945, titre: "Tour Eiffel", desc: "Paris" },
  { id: 2, lat: 48.8606, lng: 2.3376, titre: "Louvre", desc: "Musée" },
];
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="Retour" onPress={() => router.back()} />
        <Text style={styles.title}>Carte Leaflet</Text>
      </View>
       <LeafletMap markers={mesPoints} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
