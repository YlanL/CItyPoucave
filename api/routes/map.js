const express = require("express");
const { pool } = require("../database/pool");

const router = express.Router();

// POST /map
router.post("/anomaly-post", async (req, res) => {
  try {
    const { latitude, longitude } = req.body || {};

    if (!latitude || !longitude) {
      return res.status(400).json({ error: "Champs obligatoires manquants" });
    }

    const text =
      "INSERT INTO anomalie (latitude, longitude, nb_downvote, nb_upvote, id_tp_ano) VALUES ($1, $2, $3, $4, $5)";
    const values = [
      latitude,
      longitude,
      0, // nb_downvote
      0, // nb_upvote
      1, // id_tp_ano (exemple, à remplacer par la valeur appropriée)
    ];

    const result = await pool.query(text, values);

    return res.status(201).json({
      message: "Anomalie enregistrée avec succès",
    });
  } catch (error) {
    console.error("Erreur SQL complète :", error);
    return res.status(500).json({ error: error.message });
  }
});

router.get("/anomaly-get", async (req, res) => {
  try {
    const text = "SELECT latitude::float as lat, longitude::float as lng FROM anomalie";

    const result = await pool.query(text);

    return res.status(201).json({
      message: "Anomalies recupérées avec succès",
      data: result.rows,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de connexion à la base" });
  }
});

module.exports = router;
