const { Cliente } = require('../domain');
const { Op } = require('sequelize');

class ClienteRepository {
  async getAll(searchQuery = '') {
    const queryOptions = {};

    if (searchQuery) {
      queryOptions.where = {
        [Op.or]: [
          { name: { [Op.like]: `%${searchQuery}%` } },
          { phone: { [Op.like]: `%${searchQuery}%` } }
        ]
      };
    }

    return await Cliente.findAll(queryOptions);
  }

  async getById(id) {
    return await Cliente.findByPk(id);
  }

  async create(clienteData) {
    return await Cliente.create(clienteData);
  }
}

module.exports = new ClienteRepository();