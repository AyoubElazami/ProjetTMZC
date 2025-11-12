const disponibiliteModel = require('../models/disponibiliteModel');

const ajouterDisponibilite = async (req, res) => {
    const moniteurId = req.user.id;
    const { dateHeure } = req.body;

    if (!dateHeure) {
        return res.status(400).json({ message: "La dateHeure est requise" });
    }

    try {
        const id = await disponibiliteModel.addDisponibilite(moniteurId, dateHeure);
        res.status(201).json({ message: 'Disponibilité ajoutée', id });
    } catch (error) {
        res.status(400).json({ message: error.message || error });
    }
};

// Pour que le moniteur voit ses propres dispos
const getDisponibilitesMoniteur = async (req, res) => {
    const moniteurId = req.user.id;

    try {
        const disponibilites = await disponibiliteModel.getDisponibilitesByMoniteur(moniteurId);
        res.json(disponibilites);
    } catch (error) {
        res.status(500).json({ message: error.message || error });
    }
};

// Pour que l'élève connecté voit les dispos de tous les moniteurs
const getDisponibilitesTous = async (req, res) => {
    try {
        const disponibilites = await disponibiliteModel.getAllDisponibilitesAvecMoniteur();
        res.json(disponibilites);
    } catch (error) {
        res.status(500).json({ message: error.message || error });
    }
};

const supprimerDisponibilite = async (req, res) => {
    const moniteurId = req.user.id;
    const dispoId = req.params.id;
  
    try {
      // Supprimer la disponibilité en vérifiant qu'elle appartient bien au moniteur
      const result = await disponibiliteModel.deleteDisponibilite(dispoId, moniteurId);
  
      if (result.affectedRows === 0) {
        // Pas de ligne supprimée => dispo pas trouvée ou pas à ce moniteur
        return res.status(404).json({ message: 'Disponibilité non trouvée ou accès refusé.' });
      }
  
      res.json({ message: 'Disponibilité supprimée avec succès.' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erreur lors de la suppression de la disponibilité.' });
    }
  };

module.exports = { ajouterDisponibilite, getDisponibilitesMoniteur, getDisponibilitesTous, supprimerDisponibilite };
