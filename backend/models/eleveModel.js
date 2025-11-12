const db = require('../config/db');

const getEleveById = (id) => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM utilisateur WHERE id = ? AND role = "eleve"', [id], (err, results) => {
            if (err) return reject(err);
            resolve(results[0]);
        });
    });
};


const getAllEleves = () => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM eleve', (err, results) => {
        if (err) reject(err)
        resolve(results)
      })
    })
  }
  
  const createEleve = (userId, suiviProgression) => {
    return new Promise((resolve, reject) => {
      db.query('INSERT INTO eleve (utilisateur_id, suiviProgression) VALUES (?, ?)', [userId, suiviProgression], (err, result) => {
        if (err) reject(err)
        resolve(result.insertId)
      })
    })
  }
  
  module.exports = { getAllEleves, createEleve }

module.exports = { getEleveById };
