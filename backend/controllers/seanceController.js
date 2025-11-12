const seanceModel = require('../models/seanceModel')

const getAllSeances = async (req, res) => {
  try {
    const seances = await seanceModel.getAllSeances();
    res.json(seances);
  } catch (err) {
    res.status(500).json({ message: err.message || err });
  }
};

const createSeance = async (req, res) => {
  // Ici on récupère bien les valeurs depuis le body
  const { moniteurId, eleveId, dateHeure, statut = 'planifiée' } = req.body;

  if (!moniteurId || !eleveId || !dateHeure) {
    return res.status(400).json({ message: 'moniteurId, eleveId et dateHeure sont requis.' });
  }

  try {
    const id = await seanceModel.createSeance(moniteurId, eleveId, dateHeure, statut);
    res.status(201).json({ message: 'Séance créée', id });
  } catch (err) {
    res.status(400).json({ message: err.message || err });
  }
};


const reserverSeance = async (req, res) => {
  const { moniteurId, dateHeure } = req.body;
  const eleveId = req.user.id; // extrait du token JWT

  console.log("REQ BODY:", req.body); // 👈 à ajouter
  console.log("moniteurId reçu:", moniteurId); // 👈 à ajouter

  try {
    // Vérifier si la séance existe déjà
    const existing = await seanceModel.checkSeanceExists(moniteurId, eleveId, dateHeure);
    if (existing) {
      return res.status(400).json({ message: "Séance déjà réservée pour ce créneau." });
    } 

    const id = await seanceModel.createSeance(moniteurId, eleveId, dateHeure);
    res.status(201).json({ message: 'Séance réservée avec succès', id });
  } catch (err) {
    res.status(500).json({ message: err.message || err });
  }
};

const getMesReservations = async (req, res) => {
  const eleveId = req.user.id; // extrait du token JWT

  try {
    const reservations = await seanceModel.getSeancesByEleve(eleveId);
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: err.message || err });
  }
};
const getSeancesMoniteur = async (req, res) => {
  const moniteurId = req.user.id;

  try {
    const seances = await seanceModel.getSeancesByMoniteurId(moniteurId);
    res.json(seances);
  } catch (err) {
    res.status(500).json({ message: err.message || err });
  }
};

const supprimerSeance = async (req, res) => {
  const moniteurId = req.user.id;
  const seanceId = req.params.id;

  try {
    const result = await seanceModel.deleteSeance(seanceId, moniteurId);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Séance non trouvée ou accès refusé.' });
    }

    res.json({ message: 'Séance supprimée avec succès.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la suppression de la séance.' });
  }
};

module.exports = {
  getAllSeances,
  createSeance,
  reserverSeance,
  getMesReservations,
  getSeancesMoniteur,
  supprimerSeance
};

