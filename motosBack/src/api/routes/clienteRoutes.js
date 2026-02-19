const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/ClienteController');

router.post('/', (req, res) => clienteController.createCliente(req, res));
router.get('/', (req, res) => clienteController.getClientes(req, res));
router.get('/:id', (req, res) => clienteController.getClienteById(req, res));

module.exports = router;
