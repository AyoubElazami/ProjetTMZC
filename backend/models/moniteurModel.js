const db = require('../config/db');
const { getUserById } = require('./userModel'); // Assure-toi d’avoir cette fonction

// Obtenir un moniteur par son ID (depuis la table utilisateur)
const getMoniteurById = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM utilisateur WHERE id = ? AND role = "moniteur"',
      [id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      }
    );
  });
};

// Obtenir TOUS les moniteurs depuis la table utilisateur
const getAllMoniteurs = () => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM utilisateur WHERE role = "moniteur"',
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// Créer une entrée dans la table `moniteur` uniquement si elle n’existe pas encore
const createMoniteur = async (userId) => {
  try {
    const user = await getUserById(userId);
    if (!user) {
      throw new Error("Utilisateur non trouvé");
    }

    if (user.role !== 'moniteur') {
      throw new Error("Cet utilisateur n'a pas le rôle moniteur");
    }

    // Vérifier si l'utilisateur est déjà dans la table moniteur
    const [existing] = await new Promise((resolve, reject) => {
      db.query(
        'SELECT * FROM moniteur WHERE utilisateur_id = ?',
        [userId],
        (err, results) => {
          if (err) return reject(err);
          resolve(results);
        }
      );
    });

    if (existing) {
      throw new Error("Ce moniteur existe déjà dans la table `moniteur`");
    }

    // Insérer dans la table moniteur
    return new Promise((resolve, reject) => {
      db.query(
        'INSERT INTO moniteur (utilisateur_id) VALUES (?)',
        [userId],
        (err, result) => {
          if (err) return reject(err);
          resolve(result.insertId);
        }
      );
    });
  } catch (error) {
    return Promise.reject(error.message || error);
  }
};

// Nouvelle fonction : récupérer les élèves associés au moniteur
const getElevesByMoniteurId = (moniteurId) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT DISTINCT u.id, u.nom, u.email 
      FROM utilisateur u
      INNER JOIN seance se ON u.id = se.eleve_id
      WHERE se.moniteur_id = ?
    `;
    db.query(sql, [moniteurId], (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

// Exportation des fonctions
module.exports = {
  getAllMoniteurs,
  getMoniteurById,
  createMoniteur,
  getElevesByMoniteurId
};
