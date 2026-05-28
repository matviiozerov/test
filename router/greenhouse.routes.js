const express = require('express');
const router = express.Router();
const greenhouseController = require('../controller/greenhouse.controller');

router.get('/', greenhouseController.findAll);
router.get('/:id', greenhouseController.findById);
router.post('/', greenhouseController.create);
router.put('/:id', greenhouseController.update);
router.delete('/:id', greenhouseController.delete);

module.exports = router;