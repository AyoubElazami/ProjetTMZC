const db = require('../config/db'); // assure-toi d'importer la connexion à la base

const getMonProfil = (req, res) => {
  const userId = req.user.id; // ID extrait du token JWT (via middleware d'authentification)

  db.query('SELECT id, nom, email, role FROM utilisateur WHERE id = ?', [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Erreur lors de la récupération du profil." });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }

    res.status(200).json(results[0]);
  });
};

module.exports = {
  getMonProfil
};
