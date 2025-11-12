const express = require('express');
const { body, validationResult } = require('express-validator');
const authController = require('../controllers/authController');
const router = express.Router();

// Route d'inscription
router.post(
    '/register',
    [
        body('prenom').not().isEmpty().trim().escape(),
        body('nom').not().isEmpty().trim().escape(),
        body('email').isEmail().normalizeEmail(),
        body('mot_de_passe').isLength({ min: 6 }),
        body('telephone').isNumeric().isLength({ min: 10 }).trim().escape(),
        body('role').isIn(['eleve', 'moniteur']),
    ],
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        authController.register(req, res);
    }
);

// Route de connexion
router.post(
    '/login',
    [
        body('email').isEmail().normalizeEmail(),
        body('mot_de_passe').isLength({ min: 6 }),
    ],
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        authController.login(req, res);
    }
);

module.exports = router;
