const express = require('express');
const router = express.Router();
const flowerController = require('../controller/flower.controller');

router.get('/', flowerController.findAll);
router.get('/:id', flowerController.findById);
router.post('/', flowerController.create);
router.put('/:id', flowerController.update);
router.delete('/:id', flowerController.delete);

module.exports = router;