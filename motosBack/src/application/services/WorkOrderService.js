const workOrderRepo = require('../../infrastructure/WorkOrderRepository');
const motoRepo = require('../../infrastructure/MotoRepository'); 

const ESTADOS = {
  RECIBIDA: 0,
  DIAGNOSTICO: 1,
  EN_PROCESO: 2,
  LISTA: 3,
  ENTREGADA: 4,
  CANCELADA: 5
};

class WorkOrderService {
  async createOrder(orderData) {
    const moto = await motoRepo.getById(orderData.motoId);
    if (!moto) {
      throw new Error('No se puede crear la orden: la moto no existe');
    }
    
    orderData.status = ESTADOS.RECIBIDA; 
    orderData.total = 0;
    return await workOrderRepo.create(orderData);
  }

  async getOrders(filters) {
    return await workOrderRepo.getAll(filters);
  }

  async getOrderById(id) {
    const order = await workOrderRepo.getById(id);
    if (!order) throw new Error('Orden no encontrada');
    return order;
  }

  async updateOrderStatus(id, newStatusText) {
    const order = await workOrderRepo.getById(id);
    if (!order) throw new Error('Orden no encontrada');

    const currentStatus = order.status;
    const newStatus = ESTADOS[newStatusText];

    if (newStatus === undefined) throw new Error('Estado desconocido');

    if (newStatus === ESTADOS.CANCELADA && currentStatus === ESTADOS.ENTREGADA) {
      throw new Error('Transición inválida: No se puede cancelar una orden ya entregada');
    }

    if (newStatus !== ESTADOS.CANCELADA) {
       if (newStatus !== currentStatus + 1) {
         throw new Error(`Transición inválida de estado actual al estado solicitado`);
       }
    }

    await workOrderRepo.updateStatus(id, newStatus);
    return { message: 'Estado actualizado correctamente' };
  }
}

module.exports = new WorkOrderService();
