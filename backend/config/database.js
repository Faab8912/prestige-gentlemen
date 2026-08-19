const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // Charset utf8mb4 : indispensable pour lire correctement les caracteres
  // accentues (e, e, a, c...) et les emojis dans les avis clients. Sans ce
  // parametre, mysql2 negocie utf8mb3 par defaut et les octets sont mal
  // interpretes cote client (le fameux "Ã©" au lieu de "e").
  charset: "utf8mb4",
});

const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL connecté avec succès");
    connection.release();
  } catch (error) {
    console.error("Erreur de connexion MySQL:", error.message);
  }
};

module.exports = { pool, testConnection };
