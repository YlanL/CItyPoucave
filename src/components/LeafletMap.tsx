  import { useEffect, useRef } from "react";
  import { StyleSheet } from "react-native";
  import { WebView } from "react-native-webview";

  import leafletMapDocument from "./leafletMapDocument";

  type MarkerItem = {
    id: number;
    lat: number;
    lng: number;
    titre: string;
    desc: string;
  };

  export default function LeafletMap({ markers = [] }: { markers?: MarkerItem[] }) {
    const webViewRef = useRef<WebView>(null);

    const handleLoadEnd = () => {
      const script = `
        if (window.afficherMarqueurs) {
          window.afficherMarqueurs(${JSON.stringify(markers)});
        }
        true;
      `;
      webViewRef.current?.injectJavaScript(script);
    };
    useEffect(() => {
      handleLoadEnd();
    }, [markers]);
    return (
      <WebView
        ref={webViewRef}
        onLoadEnd={handleLoadEnd}
        source={{ html: leafletMapDocument }}
        mixedContentMode="always"
        originWhitelist={['*']}
        style={styles.map}
        javaScriptEnabled
        accessible
        accessibilityLabel="Carte interactive"
      />
    );
  }

  const styles = StyleSheet.create({
    map: {
      flex: 1,
      backgroundColor: "#e2e8f0",
    },
  });
