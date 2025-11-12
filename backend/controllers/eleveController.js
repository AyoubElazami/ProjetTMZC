const eleveModel = require('../models/eleveModel')

const getAllEleves = async (req, res) => {
  try {
    const eleves = await eleveModel.getAllEleves()
    res.json(eleves)
  } catch (err) {
    res.status(500).json({ message: err })
  }
}

const createEleve = async (req, res) => {
  const { userId, suiviProgression } = req.body
  try {
    const id = await eleveModel.createEleve(userId, suiviProgression)
    res.status(201).json({ message: 'Élève créé', id })
  } catch (err) {
    res.status(400).json({ message: err })
  }
}

module.exports = { getAllEleves, createEleve }
