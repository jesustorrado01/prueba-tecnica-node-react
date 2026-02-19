const workOrderService = require('../../application/services/WorkOrderService');

class WorkOrderController {
  async createWorkOrder(req, res) {
    try {
      const order = await workOrderService.createOrder(req.body);
      return res.status(201).json(order);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async getOrders(req, res) {
    try {
      const filters = {
        status: req.query.status,
        plate: req.query.plate,
        page: req.query.page,
        pageSize: req.query.pageSize
      };
      const orders = await workOrderService.getOrders(filters);
      return res.status(200).json(orders);
    } catch (error) {
      return res.status(500).json({ error: 'Error interno del servidor al obtener órdenes' });
    }
  }

  async getOrderById(req, res) {
    try {
      const { id } = req.params;
      const order = await workOrderService.getOrderById(id);
      return res.status(200).json(order);
    } catch (error) {
      if (error.message === 'Orden no encontrada') {
        return res.status(404).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body; 
      const result = await workOrderService.updateOrderStatus(id, status);
      return res.status(200).json(result);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new WorkOrderController();
