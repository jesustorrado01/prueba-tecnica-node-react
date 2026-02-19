const { WorkOrder, Moto, Cliente } = require('../domain');
const { Op } = require('sequelize'); // Importación necesaria para la búsqueda parcial

class WorkOrderRepository {
  async getAll({ status, plate, page = 1, pageSize = 10 }) {
    const queryOptions = {
      include: [
        {
          model: Moto,
          as: 'moto',
          where: plate ? { placa: { [Op.like]: `%${plate}%` } } : undefined,
          include: [{ model: Cliente, as: 'cliente' }]
        }
      ],
      limit: parseInt(pageSize),
      offset: (parseInt(page) - 1) * parseInt(pageSize),
      subQuery: false
    };

    if (status !== undefined && status !== '') {
      queryOptions.where = { status: parseInt(status) };
    }

    return await WorkOrder.findAndCountAll(queryOptions);
  }

  async getById(id) {
    return await WorkOrder.findByPk(id, {
      include: [
        { model: Moto, as: 'moto', include: [{ model: Cliente, as: 'cliente' }] },
        'items'
      ]
    });
  }

  async create(orderData) {
    return await WorkOrder.create(orderData);
  }

  async updateStatus(id, newStatus) {
    return await WorkOrder.update({ status: newStatus }, { where: { id } });
  }

  async updateTotal(id, newTotal) {
    return await WorkOrder.update({ total: newTotal }, { where: { id } });
  }

}

module.exports = new WorkOrderRepository();
