// backend/db.js
const mysql = require('mysql2')

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // ajoute ton mot de passe MySQL si nécessaire
  database: 'elearning', // change avec le nom de ta base
})

db.connect((err) => {
  if (err) {
    console.error('❌ Erreur de connexion à MySQL :', err.message)
  } else {
    console.log('✅ Connecté à MySQL')
  }
})

module.exports = db
