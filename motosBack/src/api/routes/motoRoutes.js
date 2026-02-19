const express = require('express');
const router = express.Router();
const motoController = require('../controllers/MotoController');

router.post('/', (req, res) => motoController.createMoto(req, res));
router.get('/', (req, res) => motoController.getMotos(req, res));
router.get('/:id', (req, res) => motoController.getMotoById(req, res));

module.exports = router;
