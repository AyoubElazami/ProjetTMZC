const db = require('../config/db');
const bcrypt = require('bcryptjs');

// Fonction pour enregistrer un utilisateur
const registerUser = (prenom, nom, email, mot_de_passe, telephone, role) => {
    return new Promise((resolve, reject) => {
        // Vérifier si l'email existe déjà
        db.query('SELECT * FROM utilisateur WHERE email = ?', [email], (err, results) => {
            if (err) reject(err);
            if (results.length > 0) {
                reject('Email déjà utilisé');
            } else {
                // Hacher le mot de passe
                bcrypt.hash(mot_de_passe, 10, (err, hashedPassword) => {
                    if (err) reject(err);
                    // Insérer l'utilisateur dans la base de données
                    db.query(
                        'INSERT INTO utilisateur (prenom, nom, email, mot_de_passe, telephone, role) VALUES (?, ?, ?, ?, ?, ?)',
                        [prenom, nom, email, hashedPassword, telephone, role],
                        (err, result) => {
                            if (err) reject(err);
                            resolve(result.insertId);
                        }
                    );
                });
            }
        });
    });
};

// Fonction pour vérifier la connexion de l'utilisateur
const loginUser = (email, mot_de_passe) => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM utilisateur WHERE email = ?', [email], (err, results) => {
            if (err) return reject(err);
            if (results.length === 0) return reject('Email ou mot de passe incorrect');

            const user = results[0];
            bcrypt.compare(mot_de_passe, user.mot_de_passe, (err, isMatch) => {
                if (err) return reject(err);
                if (!isMatch) return reject('Email ou mot de passe incorrect');
                resolve(user);
            });
        });
    });
};

const getUserById = (id) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM utilisateur WHERE id = ?', [id], (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      });
    });
  };

module.exports = { registerUser, loginUser ,getUserById };
