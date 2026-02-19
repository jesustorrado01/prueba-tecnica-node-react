const express = require('express');
const router = express.Router();
const workOrderController = require('../controllers/WorkOrderController');
const itemsController = require('../controllers/OrdenItemsController');

router.post('/', (req, res) => workOrderController.createWorkOrder(req, res));
router.patch('/:id/status', (req, res) => workOrderController.updateStatus(req, res));
router.get('/', (req, res) => workOrderController.getOrders(req, res));
router.get('/:id', (req, res) => workOrderController.getOrderById(req, res));

router.post('/:id/items', (req, res) => itemsController.addItem(req, res));
router.delete('/items/:itemId', (req, res) => itemsController.deleteItem(req, res));

module.exports = router;