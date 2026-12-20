//map basé a Paris parce que flemme de faire a géoloc maintenant
import { Asset } from "expo-asset";
import { Platform } from "react-native";
import API_CONFIG from "../config/api";

const rawUri = Asset.fromModule(
  require("../../assets/images/marker_eau.svg"),
).uri;
const markerUri =
  Platform.OS === "web" &&
  typeof window !== "undefined" &&
  rawUri.startsWith("/")
    ? `${window.location.origin}${rawUri}`
    : rawUri;

const leafletMapDocument = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <link
      rel="stylesheet"
      href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
      crossorigin=""
    />
    <style>
      html, body, #map { width: 100%; height: 100%; margin: 0; }
      body { overflow: hidden; }
      .leaflet-control-attribution { font-size: 10px !important; }
      .leaflet-control-zoom a {
        width: 40px !important;
        height: 40px !important;
        line-height: 40px !important;
        font-size: 22px !important;
      }
    </style>
  </head>
  <body>
    <div id="map" role="application" aria-label="Carte interactive"></div>
    <dialog id="marker-dialog">
      <h2 id="marker-dialog-description">Voulez-vous ajouter un marqueur à cet endroit ?</h2>
      <select name="anomaly" id="anomaly-select">
        <option value="">Veuillez choisir une anomalie</option>
        <option value="road">Voirie et chaussée</option>
        <option value="furniture">Mobilier et signalisation</option>
        <option value="park">Espaces verts et vegetation</option>
        <option value="trash">Propreté et déchets</option>
        <option value="water">Eau et réseaux</option>f
        <option value="other">Autres</option>
      </select>
      <button id="marker-dialog-confirm">Oui</button>
      <button id="marker-dialog-cancel"">Non</button>
    </dialog>
    <script
      src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
      integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
      crossorigin=""
    ></script>

    <script>
    const dialog = document.getElementById("marker-dialog"); //bouton pour marker
    const confirmButton = document.getElementById("marker-dialog-confirm");
    const cancelButton = document.getElementById("marker-dialog-cancel");
    const anomalySelect = document.getElementById("anomaly-select");
      const map = L.map("map", {
        center: [48.8566, 2.3522],
        zoom: 13,
        zoomControl: false,
        scrollWheelZoom: false
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);

      L.control.zoom({ position: "topright" }).addTo(map);

      fetch('${API_CONFIG.BASE_URL}/anomaly_type-get')
           .then(response => response.json())
           .then(data => {
           data.forEach(item => {
            select.innerHTML += '<option value="' + item.id + '">' + item.nom + '</option>';
          });
      });


          

        

      // Groupe pour contenir tous les marqueurs envoyés par React Native
      const groupeMarqueurs = L.featureGroup().addTo(map);
      const markerIcon = L.icon({
      iconUrl: '${markerUri}',
      iconSize: [36, 54],
      iconAnchor: [18, 54],
      popupAnchor: [0, -48]
    }); 
      // Fonction appelée par LeafletMap.tsx
      window.afficherMarqueurs = function(liste) { 
        groupeMarqueurs.clearLayers();

        liste.forEach(function(point) {
          L.marker([point.lat, point.lng], { icon: markerIcon })
            .bindPopup("<b>" + point.titre + "</b><br>" + point.desc)
            .addTo(groupeMarqueurs);
        });
    
        // Recadre automatiquement la carte pour voir tous les points (Bastia + Louvre)
        if (liste.length > 0) {
          map.fitBounds(groupeMarqueurs.getBounds(), { padding: [40, 40] });
        }
      };

     

      const saveData = async () => {
    try {
      const result = await fetch("${API_CONFIG.BASE_URL}/marker-post",{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latitude, longitude }),
      });
      

      const data = await result.json();

      if (result.ok){
        alert("Anomalie enregistrée avec succès");
      } else {
        alert(data.error ?? "Erreur lors de l'enregistrement de l'anomalie");
      }
    } catch (error) {
      alert("Impossible de joindre le serveur");
    }
  };
      let latitude = "";
      let longitude = "";
      map.on('click', function(e) {
          dialog.showModal();
          confirmButton.onclick = function() {
          var marker = new L.marker([e.latlng.lat, e.latlng.lng], { icon: markerIcon }).addTo(map);
          latitude = e.latlng.lat;
          longitude = e.latlng.lng;
          saveData();
          dialog.close();
        };
        cancelButton.onclick = function() {
          dialog.close();
        };
    

      });
    </script>
  </body>
</html>`;

export default leafletMapDocument;

//https://www.youtube.com/watch?v=nuvictDdCHI
