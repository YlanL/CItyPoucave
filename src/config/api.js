  import { Platform } from "react-native";

  const API_CONFIG = {
    BASE_URL:
      Platform.OS === "web" ? "http://localhost:3000" : "http://10.0.2.2:3000",
    //10.0.2.2 => adresse du localhost du pc depuis l'interface android
    // localhost prend en compte le localhost du telephone émulé et pas le pc.
  };

  export default API_CONFIG;
