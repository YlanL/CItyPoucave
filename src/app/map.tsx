import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
import { useEffect } from "react";
import LeafletMap from "@/components/LeafletMap";
import API_CONFIG from "@/config/api";
import { useState } from "react";
export default function MapScreen() {
  const router = useRouter();

  const [MapPoints, setMapPoints] = useState([]);
  useEffect(() => {
    fetch(`${API_CONFIG.BASE_URL}/anomaly-get`)
      .then((response) => response.json())
      .then((json) => {
        setMapPoints(json.data || []);
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="Retour" onPress={() => router.back()} />
        <Text style={styles.title}>Carte Leaflet</Text>
      </View>
      <LeafletMap markers={MapPoints} />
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
