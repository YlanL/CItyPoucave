//map basé a Paris parce que flemme de faire a géoloc maintenant
import { Asset } from "expo-asset";
import { Platform } from "react-native";
import API_CONFIG from "../config/api";

const getMarkerUri = (assetModule) => {
  const rawUri = Asset.fromModule(assetModule).uri;
  return Platform.OS === "web" &&
    typeof window !== "undefined" &&
    rawUri.startsWith("/")
    ? `${window.location.origin}${rawUri}`
    : rawUri;
};

// Associez chaque ID de la BDD à son fichier image
const markerUris = {
  1: getMarkerUri(require("../../assets/images/marker_route.svg")), // Voirie
  2: getMarkerUri(require("../../assets/images/marker_mobilier.svg")), // Mobilier
  3: getMarkerUri(require("../../assets/images/marker_dechet.svg")), // Propreté
  4: getMarkerUri(require("../../assets/images/marker_eau.svg")), // Eau
  5: getMarkerUri(require("../../assets/images/marker_arbre.svg")), // Espaces verts
  6: getMarkerUri(require("../../assets/images/marker_autre.svg")), // Autres
};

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
          <option value="1">Voirie et chaussée</option>
          <option value="2">Mobilier et signalisation</option>
          <option value="5">Espaces verts et vegetation</option>
          <option value="3">Propreté et déchets</option>
          <option value="4">Eau et réseaux</option>
          <option value="6">Autres</option>
        </select>
        <button id="marker-dialog-confirm">Oui</button>
        <button id="marker-dialog-cancel">Non</button>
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
      const markerUris = ${JSON.stringify(markerUris)};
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



        // Groupe pour contenir tous les marqueurs envoyés par React Native
        const groupeMarqueurs = L.featureGroup().addTo(map);

      function getMarkerIcon(id) { //permet de recup le bon marker
        return L.icon({
          iconUrl: markerUris[id], // Utilise l'ID pour récupérer l'URI du marqueur correspondant
          iconSize: [36, 54],
          iconAnchor: [18, 54],
          popupAnchor: [0, -48]
        });
      }

      
        // Fonction appelée par LeafletMap.tsx
        window.afficherMarqueurs = function(liste) { 
          groupeMarqueurs.clearLayers();

          liste.forEach(function(point) {
            L.marker([point.lat, point.lng], {icon: getMarkerIcon(point.typeAnomalie) })
              .bindPopup("<b>" + point.titre + "</b><br>" + point.desc)
              .addTo(groupeMarqueurs);
          });
      
          // Recadre automatiquement la carte pour voir tous les points (Bastia + Louvre)
          if (liste.length > 0) {
            map.fitBounds(groupeMarqueurs.getBounds(), { padding: [40, 40] });
          }
        };

      

        const saveData = async () => {//bdd
      try {
        const result = await fetch("${API_CONFIG.BASE_URL}/marker-post",{
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ latitude, longitude, typeAnomalie }),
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
        let typeAnomalie = "";

        map.on('click', function(e) {
            dialog.showModal();
            confirmButton.onclick = function() { //confirmation avec oui
            if (!anomalySelect.value) { //si aucune anomalie
              alert("Veuillez sélectionner une anomalie avant de confirmer.");
              return;
            }
            latitude = e.latlng.lat;
            longitude = e.latlng.lng;
            saveData();
            dialog.close();
            var marker = new L.marker([e.latlng.lat, e.latlng.lng], { icon: getMarkerIcon(typeAnomalie) }).addTo(map);
          };

          //changement de l'anomalie select
          anomalySelect.onchange = function() { 
            typeAnomalie = anomalySelect.value;
          };
          //"non" pour fermer dialog
          cancelButton.onclick = function() {
            dialog.close();
          };
      

        });
      </script>
    </body>
  </html>`;

export default leafletMapDocument;

//https://www.youtube.com/watch?v=nuvictDdCHI
