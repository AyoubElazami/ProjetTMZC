const moniteurModel = require('../models/moniteurModel')

const getAllMoniteurs = async (req, res) => {
  try {
    const moniteurs = await moniteurModel.getAllMoniteurs()
    res.json(moniteurs)
  } catch (err) {
    res.status(500).json({ message: err })
  }
}

const createMoniteur = async (req, res) => {
  const { userId } = req.body
  try {
    const id = await moniteurModel.createMoniteur(userId)
    res.status(201).json({ message: 'Moniteur créé', id })
  } catch (err) {
    res.status(400).json({ message: err })
  }
}
const getMesEleves = async (req, res) => {
  const moniteurId = req.user.id; // récupéré depuis le token

  try {
    const eleves = await moniteurModel.getElevesByMoniteurId(moniteurId);
    res.json(eleves);
  } catch (err) {
    console.error("Erreur getMesEleves:", err);
    res.status(500).json({ message: err.message || "Erreur serveur" });
  }
};

module.exports = { getAllMoniteurs, createMoniteur, getMesEleves }