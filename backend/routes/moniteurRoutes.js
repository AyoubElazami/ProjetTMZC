const express = require('express')
const router = express.Router()
const moniteurController = require('../controllers/moniteurController')

const verifyToken = require('../middleware/authMiddleware')

router.get('/', moniteurController.getAllMoniteurs)
router.post('/', moniteurController.createMoniteur)
router.get('/mes-eleves', verifyToken, moniteurController.getMesEleves);

module.exports = router