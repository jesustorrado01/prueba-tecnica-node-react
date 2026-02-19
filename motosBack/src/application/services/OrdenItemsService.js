const itemsRepo = require('../../infrastructure/OrdenItemsRepository');
const workOrderRepo = require('../../infrastructure/WorkOrderRepository'); 

class OrdenItemsService {
  async addItem(workOrderId, itemData) {
    if (itemData.count <= 0) {
      throw new Error('La cantidad debe ser mayor a 0');
    }
    if (itemData.unitValue < 0) {
      throw new Error('El valor unitario debe ser mayor o igual a 0');
    }

    itemData.workOrderId = workOrderId;
    const newItem = await itemsRepo.create(itemData);

    const newTotal = await itemsRepo.calculateTotal(workOrderId);
    await workOrderRepo.updateTotal(workOrderId, newTotal); 

    return newItem;
  }

  async deleteItem(itemId) {
    const item = await itemsRepo.findById(itemId);
    if (!item) {
      throw new Error('Ítem no encontrado');
    }

    const workOrderId = item.workOrderId;
    await itemsRepo.delete(itemId);

    const newTotal = await itemsRepo.calculateTotal(workOrderId);
    await workOrderRepo.updateTotal(workOrderId, newTotal);

    return { message: 'Ítem eliminado correctamente' };
  }
}

module.exports = new OrdenItemsService();
