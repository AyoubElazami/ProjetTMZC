const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

// Route d'inscription
const register = async (req, res) => {
    const { prenom, nom, email, mot_de_passe, telephone, role } = req.body;

    try {
        const userId = await userModel.registerUser(prenom, nom, email, mot_de_passe, telephone, role);
        res.status(201).json({ message: 'Utilisateur inscrit avec succès', userId });
    } catch (error) {
        res.status(400).json({ message: error });
    }
};

// Route de connexion
const login = async (req, res) => {
    const { email, mot_de_passe } = req.body;

    try {
        const user = await userModel.loginUser(email, mot_de_passe);

        // Génère le token avec l'id et le rôle
        const token = jwt.sign(
            { id: user.id, role: user.role },
            'SECRET_KEY',
            { expiresIn: '1h' }
        );

        // 🟢 Renvoie le token ET le rôle dans la réponse
        res.json({
            message: 'Connexion réussie',
            token,
            role: user.role
        });

    } catch (error) {
        res.status(400).json({ message: error.message || 'Erreur de connexion' });
    }
};


module.exports = { register, login };
