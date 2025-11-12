const db = require('../config/db');

const addDisponibilite = (moniteurId, dateHeure) => {
    return new Promise((resolve, reject) => {
        db.query(
            'INSERT INTO disponibilite (moniteur_id, dateHeure) VALUES (?, ?)',
            [moniteurId, dateHeure],
            (err, result) => {
                if (err) return reject(err);
                resolve(result.insertId);
            }
        );
    });
};

const getDisponibilitesByMoniteur = (moniteurId) => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM disponibilite WHERE moniteur_id = ?', [moniteurId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

const getAllDisponibilitesAvecMoniteur = () => {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT d.id, d.dateHeure, d.moniteur_id, u.nom, u.email
        FROM disponibilite d
        JOIN utilisateur u ON d.moniteur_id = u.id
        ORDER BY d.dateHeure ASC
      `;
      db.query(query, (err, results) => {
        if (err) return reject(err);
        resolve(results);
      });
    });
  };
  
  const deleteDisponibilite = (dispoId, moniteurId) => {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM disponibilite WHERE id = ? AND moniteur_id = ?';
      db.query(sql, [dispoId, moniteurId], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  };

module.exports = {
    addDisponibilite,
    getDisponibilitesByMoniteur,
    getAllDisponibilitesAvecMoniteur,
    deleteDisponibilite
};
