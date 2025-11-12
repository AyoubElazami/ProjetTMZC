const express = require('express');
const router = express.Router();
const disponibiliteController = require('../controllers/disponibiliteController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/', verifyToken, disponibiliteController.ajouterDisponibilite);
router.get('/', verifyToken, disponibiliteController.getDisponibilitesMoniteur);
router.delete('/:id', verifyToken, disponibiliteController.supprimerDisponibilite);


router.get('/u', verifyToken, disponibiliteController.getDisponibilitesTous);
module.exports = router;


