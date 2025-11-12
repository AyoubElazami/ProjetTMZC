const express = require('express')
const router = express.Router()
const eleveController = require('../controllers/eleveController')

router.get('/', eleveController.getAllEleves)
router.post('/', eleveController.createEleve)

module.exports = router