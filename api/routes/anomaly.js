const express = require("express");
const { pool } = require("../database/pool");

const router = express.Router();


router.get("/anomaly_type-get", async (req, res) => {
  try {
    const text = "SELECT id_tp_ano::bigint as id_type_ano, lib_tp_ano::text as lib_type_ano FROM anomalie";

    const result = await pool.query(text);

    return res.status(201).json({
      message: "Types d'anomalies récupérés avec succès",
      data: result.rows,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de connexion à la base" });
  }
});

module.exports = router;
