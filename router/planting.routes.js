const express = require('express');
const router = express.Router();
const plantingController = require('../controller/planting.controller');

router.get('/', plantingController.findAll);
router.get('/:id', plantingController.findById);
router.post('/', plantingController.create);
router.put('/:id', plantingController.update);
router.delete('/:id', plantingController.delete);

module.exports = router;