const express = require('express');
const router = express.Router();

const seedController = require('../controller/seed.controller');


// GET запит для отримання всіх записів
router.get('/', seedController.findAll);

// GET запит для пошуку за id
router.get('/:id', seedController.findById);

// POST запит для створення нового запису
router.post('/', seedController.create);

// PUT запит для оновлення запису за id
router.put('/:id', seedController.update);

// DELETE запит для видалення запису за id
router.delete('/:id', seedController.delete);

module.exports = router;