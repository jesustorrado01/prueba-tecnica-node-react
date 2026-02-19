const { OrdenItems } = require('../domain');

class OrdenItemsRepository {
  async create(itemData) {
    return await OrdenItems.create(itemData);
  }

  async findById(id) {
    return await OrdenItems.findByPk(id);
  }

  async delete(id) {
    return await OrdenItems.destroy({ where: { id } });
  }

  async calculateTotal(workOrderId) {
    const items = await OrdenItems.findAll({ where: { workOrderId } });
    let total = 0;
    for (let i = 0; i < items.length; i++) {
      total += items[i].count * items[i].unitValue;
    }
    return total;
  }
}

module.exports = new OrdenItemsRepository();
