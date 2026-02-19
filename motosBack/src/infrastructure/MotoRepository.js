const { Moto, Cliente } = require('../domain');

class MotoRepository {
  
  async getAll(placaFilter = '') {
    const queryOptions = {
      include: [{ model: Cliente, as: 'cliente' }]
    };

    if (placaFilter) {
      queryOptions.where = { placa: placaFilter };
    }

    return await Moto.findAll(queryOptions);
  }

  async getById(id) {
    return await Moto.findByPk(id, {
      include: [{ model: Cliente, as: 'cliente' }]
    });
  }

  async getByPlaca(placa) {
    return await Moto.findOne({ where: { placa } });
  }

  async create(motoData) {
    return await Moto.create(motoData);
  }
}

module.exports = new MotoRepository();
