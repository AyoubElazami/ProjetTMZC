const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authMiddleware');
const utilisateurController = require('../controllers/utilisateurController');

router.get('/profil', verifyToken, utilisateurController.getMonProfil);

module.exports = router;
