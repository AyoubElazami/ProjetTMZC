const express = require('express')
const router = express.Router()
const seanceController = require('../controllers/seanceController')

const verifyToken = require('../middleware/authMiddleware')
router.get('/', seanceController.getAllSeances)
router.post('/', seanceController.createSeance)

router.post('/reserver', verifyToken, seanceController.reserverSeance);
router.get('/mes-reservations', verifyToken, seanceController.getMesReservations);

router.get('/moniteur', verifyToken, seanceController.getSeancesMoniteur);
router.delete('/:id', verifyToken, seanceController.supprimerSeance);


module.exports = router