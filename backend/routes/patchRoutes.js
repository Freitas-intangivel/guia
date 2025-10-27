const express = require('express');
const router = express.Router();
const patchController = require('../controllers/patchesController');

router.get('/', patchController.listarPatches);

module.exports = router;