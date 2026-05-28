const express = require('express');
const router = express.Router();
const orderController = require('../controller/order.controller');

router.get('/', orderController.findAll);
router.get('/:id', orderController.findById);
router.post('/', orderController.create);
router.put('/:id', orderController.update);
router.delete('/:id', orderController.delete);

module.exports = router;