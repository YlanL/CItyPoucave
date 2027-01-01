import { createElement, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";

import leafletMapDocument from "./leafletMapDocument";

type MarkerItem = {
  id?: number;
  lat: number;
  lng: number;
  titre?: string;
  desc?: string;
};

export default function LeafletMap({ markers = [] }: { markers?: MarkerItem[] }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleLoadEnd = () => {
    const win = iframeRef.current?.contentWindow as any;
    if (win && win.afficherMarqueurs) {
      win.afficherMarqueurs(markers);
    }
  };

  useEffect(() => {
    handleLoadEnd();
  }, [markers]);

  return (
    <View style={styles.container}>
      {createElement("iframe", {
        ref: iframeRef,
        onLoad: handleLoadEnd,
        title: "Carte interactive",
        srcDoc: leafletMapDocument,
        style: { width: "100%", height: "100%", border: "none", display: "block" },
        allowFullScreen: true,
        loading: "lazy",
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
