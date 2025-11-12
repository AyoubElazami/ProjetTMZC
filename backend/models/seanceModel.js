const db = require('../config/db');

const createSeance = (moniteurId, eleveId, dateHeure, statut = 'planifiée') => {
  return new Promise((resolve, reject) => {
    db.query(
      'INSERT INTO seance (moniteur_id, eleve_id, dateHeure, statut) VALUES (?, ?, ?, ?)',
      [moniteurId, eleveId, dateHeure, statut],
      (err, result) => {
        if (err) return reject(err);
        resolve(result.insertId);
      }
    );
  });
};

const getAllSeances = () => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM seance', (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

const getSeancesByEleve = (eleveId) => {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM seance WHERE eleve_id = ?', [eleveId], (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

const checkSeanceExists = (moniteurId, eleveId, dateHeure) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT id FROM seance WHERE moniteur_id = ? AND eleve_id = ? AND dateHeure = ?',
      [moniteurId, eleveId, dateHeure],
      (err, results) => {
        if (err) return reject(err);
        resolve(results.length > 0);
      }
    );
  });
};

const getSeancesByMoniteurId = (moniteurId) => {
  return new Promise((resolve, reject) => {
    db.query(
      'SELECT * FROM seance WHERE moniteur_id = ? ORDER BY dateHeure DESC',
      [moniteurId],
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

const deleteSeance = (seanceId, moniteurId) => {
  return new Promise((resolve, reject) => {
    const query = 'DELETE FROM seance WHERE id = ? AND moniteur_id = ?';

    db.query(query, [seanceId, moniteurId], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

module.exports = {
  createSeance,
  getSeancesByEleve,
  getAllSeances,
  checkSeanceExists,
  getSeancesByMoniteurId,
  deleteSeance
};
